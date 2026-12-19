import asyncio
import hashlib
import json
from pathlib import Path
import tempfile

import edge_tts

root = Path(__file__).resolve().parent.parent
voice = 'ru-RU-SvetlanaNeural'
rate = '-20%'
lessons = json.loads((root / 'src/entities/lesson/model/lessons.json').read_text(encoding='utf-8'))
texts = {'Верно! Отлично.', 'Попробуйте ещё раз.', 'Подсказка: выберите правильный ответ.', 'Выберите цифру.', 'Теперь выберите кружки.'}
for lesson in lessons:
    for step in lesson['steps']:
        texts.add(step['instruction'])
        if step['kind'] in ('repeat', 'picture', 'choice'):
            texts.add(step['display'])
        texts.update(step.get('options', []) if step['kind'] in ('choice', 'picture') else [])


async def main():
    audio_dir = root / 'public/audio'
    semaphore = asyncio.Semaphore(2)
    files = {text: hashlib.sha256(text.encode()).hexdigest()[:16] + '.mp3' for text in sorted(texts)}
    with tempfile.TemporaryDirectory() as temporary:
        temporary_dir = Path(temporary)

        async def generate(text):
            async with semaphore:
                # Многоточие обозначает пропуск в задании, а не произносимые символы.
                spoken = text.replace('...', '…')
                for attempt in range(5):
                    try:
                        await edge_tts.Communicate(spoken, voice, rate=rate).save(str(temporary_dir / files[text]))
                        return
                    except Exception:
                        if attempt == 4:
                            raise
                        await asyncio.sleep(2 * (attempt + 1))

        await asyncio.gather(*(generate(text) for text in files))
        for name in files.values():
            (temporary_dir / name).replace(audio_dir / name)
    (root / 'src/shared/lib/audio/audio-files.json').write_text(json.dumps(files, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'Создано аудиозаписей: {len(files)}')


if __name__ == '__main__':
    asyncio.run(main())
