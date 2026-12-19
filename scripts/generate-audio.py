import asyncio
import hashlib
import json
from pathlib import Path
import tempfile
import sys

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
    for step in lesson['steps']:
        keys.add(step['instruction'])
        if step['kind'] in ('repeat', 'picture', 'choice'):
            keys.add(step['display'])
        if step['kind'] in ('choice', 'picture'):
            keys.update(step.get('options', []))


async def main():
    audio_dir = root / 'public/audio'
    semaphore = asyncio.Semaphore(2)
    files = {
        key: hashlib.sha256(phrases[key]['text'].encode()).hexdigest()[:16] + '.mp3'
        for key in sorted(keys)
    }
    # Одинаковые тексты используют одну и ту же запись.
    texts = {filename: phrases[key]['text'] for key, filename in files.items()}
    with tempfile.TemporaryDirectory() as temporary:
        temporary_dir = Path(temporary)

        async def generate(filename, text):
            async with semaphore:
                # Многоточие обозначает пропуск в задании, а не произносимые символы.
                spoken = text.replace('...', '…')
                for attempt in range(5):
                    try:
                        await edge_tts.Communicate(spoken, voice, rate=rate).save(str(temporary_dir / filename))
                        return
                    except Exception:
                        if attempt == 4:
                            raise
                        await asyncio.sleep(2 * (attempt + 1))

        await asyncio.gather(*(generate(filename, text) for filename, text in texts.items()))
        for filename in texts:
            (temporary_dir / filename).replace(audio_dir / filename)
    for key, filename in files.items():
        phrases[key]['audio'] = filename
    (root / 'src/shared/lib/audio/phrases.json').write_text(
        json.dumps(phrases, ensure_ascii=False, indent=2) + '\n', encoding='utf-8'
    )
    print(f'Создано аудиозаписей: {len(texts)}')


if __name__ == '__main__':
    asyncio.run(main())
