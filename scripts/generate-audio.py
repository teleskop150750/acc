import ctypes
import hashlib
import json
from pathlib import Path
import wave

root = Path(__file__).resolve().parent.parent
lessons = json.loads((root / 'src/lessons.json').read_text())
texts = {'Верно! Отлично.', 'Попробуйте ещё раз.', 'Подсказка: выберите правильный ответ.', 'Выберите цифру.', 'Теперь выберите кружки.'}
for lesson in lessons:
    for step in lesson['steps']:
        texts.add(step['instruction'])
        if step['kind'] in ('repeat', 'picture', 'choice'):
            texts.add(step['display'])
        texts.update(step.get('options', []) if step['kind'] in ('choice', 'picture') else [])

lib = ctypes.CDLL('libespeak-ng.so.1')
lib.espeak_Initialize.argtypes = [ctypes.c_int, ctypes.c_int, ctypes.c_char_p, ctypes.c_int]
lib.espeak_Initialize.restype = ctypes.c_int
rate = lib.espeak_Initialize(2, 0, None, 0)
if rate <= 0:
    raise RuntimeError('Не удалось запустить синтез речи')
lib.espeak_SetVoiceByName.argtypes = [ctypes.c_char_p]
if lib.espeak_SetVoiceByName(b'ru') != 0:
    raise RuntimeError('Русский голос недоступен')
lib.espeak_SetParameter(1, 125, 0)
callback_type = ctypes.CFUNCTYPE(ctypes.c_int, ctypes.POINTER(ctypes.c_short), ctypes.c_int, ctypes.c_void_p)
chunks = []
def receive(samples, count, events):
    if samples and count:
        chunks.append(ctypes.string_at(samples, count * 2))
    return 0
callback = callback_type(receive)
lib.espeak_SetSynthCallback(callback)
lib.espeak_Synth.argtypes = [ctypes.c_void_p, ctypes.c_size_t, ctypes.c_uint, ctypes.c_int, ctypes.c_uint, ctypes.c_uint, ctypes.c_void_p, ctypes.c_void_p]
result = {}
for text in sorted(texts):
    chunks.clear()
    name = hashlib.sha256(text.encode()).hexdigest()[:16] + '.wav'
    data = text.encode('utf-8') + b'\0'
    lib.espeak_Synth(data, len(data), 0, 1, 0, 1, None, None)
    lib.espeak_Synchronize()
    with wave.open(str(root / 'public/audio' / name), 'wb') as sound:
        sound.setnchannels(1)
        sound.setsampwidth(2)
        sound.setframerate(rate)
        sound.writeframes(b''.join(chunks))
    result[text] = name
(root / 'src/audio.json').write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n')
print(f'Создано аудиозаписей: {len(result)}')
