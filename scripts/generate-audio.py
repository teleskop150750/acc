import asyncio
import hashlib
import json
from pathlib import Path
import tempfile
import sys
import time

import edge_tts

root = Path(__file__).resolve().parent.parent
voice = 'ru-RU-SvetlanaNeural'
rate = '-20%'
data = json.load(sys.stdin)
lessons = data['lessons']
phrases = data['phrases']
keys = {key for key, entry in phrases.items() if entry['audio']}
keys.update(('feedback.correct', 'feedback.try_again', 'feedback.hint', 'instruction.choose_circles'))
for lesson in lessons:
    keys.add(lesson['titleAudio'])
    for exercise in lesson['exercises']:
        keys.add(exercise['instruction'])
        for step in exercise['steps']:
            if exercise['kind'] in ('repeat', 'picture', 'choice'):
                keys.add(step['display'])
            if exercise['kind'] in ('choice', 'picture'):
                keys.update(step.get('options', []))


async def main():
    audio_dir = root / 'public/audio'
    max_concurrency = 2
    semaphore = asyncio.Semaphore(max_concurrency)
    files = {
        key: hashlib.sha256(phrases[key]['text'].encode()).hexdigest()[:16] + '.mp3'
        for key in sorted(keys)
    }
    # Одинаковые тексты используют одну и ту же запись.
    all_texts = {filename: phrases[key]['text'] for key, filename in files.items()}
    existing = {filename for filename in all_texts if (audio_dir / filename).is_file()}
    texts = {filename: text for filename, text in all_texts.items() if filename not in existing}
    aliases = {}
    for key, filename in files.items():
        aliases.setdefault(filename, []).append(key)
    total = len(texts)
    completed = 0
    progress_lock = asyncio.Lock()
    started_at = time.monotonic()
    print(
        f'Найдено готовых записей: {len(existing)}. К созданию: {total}. '
        f'Голос: {voice}. Одновременно: {max_concurrency}.',
        flush=True,
    )
    with tempfile.TemporaryDirectory() as temporary:
        temporary_dir = Path(temporary)

        async def generate(filename, text):
            nonlocal completed
            async with semaphore:
                # Многоточие обозначает пропуск в задании, а не произносимые символы.
                spoken = text.replace('...', '…')
                keys_for_text = ', '.join(aliases[filename])
                print(f'Начато: {keys_for_text} — «{text}»', flush=True)
                for attempt in range(5):
                    try:
                        await edge_tts.Communicate(spoken, voice, rate=rate).save(str(temporary_dir / filename))
                        async with progress_lock:
                            completed += 1
                            elapsed = time.monotonic() - started_at
                            print(f'Готово {completed}/{total} ({elapsed:.1f} с): {keys_for_text}', flush=True)
                        return
                    except Exception as error:
                        if attempt == 4:
                            print(f'Ошибка: {keys_for_text} — {error}', file=sys.stderr, flush=True)
                            raise
                        delay = 2 * (attempt + 1)
                        print(f'Повтор {attempt + 2}/5 через {delay} с: {keys_for_text} — {error}', file=sys.stderr, flush=True)
                        await asyncio.sleep(delay)

        await asyncio.gather(*(generate(filename, text) for filename, text in texts.items()))
        print('Сохраняю новые аудиофайлы и обновляю phrases.json…', flush=True)
        for filename in texts:
            (temporary_dir / filename).replace(audio_dir / filename)
    for key, filename in files.items():
        phrases[key]['audio'] = filename
    (root / 'src/shared/lib/audio/phrases.json').write_text(
        json.dumps(phrases, ensure_ascii=False, indent=2) + '\n', encoding='utf-8'
    )
    print(f'Готово: создано {total} аудиозаписей за {time.monotonic() - started_at:.1f} с.', flush=True)


if __name__ == '__main__':
    asyncio.run(main())
