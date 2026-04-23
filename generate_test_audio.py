import hashlib
import os
from gtts import gTTS

test_strings = [
    "Look and match.",
    "poster",
    "ruler",
    "pen",
    "crayon",
    "pencil case",
    "Read and draw.",
    "board",
    "Read and choose.",
    "What's this? Is it a pencil case?",
    "Yes, it is.",
    "No, it isn't.",
    "What's this? Is it a pencil?",
    "What's this? Is it a desk?",
    "What's this? Is it a pen?",
    "What's this? Is it a board?",
    "Is it a chair?",
    "Yes, is.",
    "Read and choose the things. Have a look! Look at the pencil case. It's really cool! What can you see in the pencil case? What's this? It's a crayon. It's orange. Look again. What's this? It's a rubber. What's this? It's a pen. It's blue. What's this? Is it a ruler? No, it isn't. It's a pencil.",
    "a rubber"
]

output_dir = "assets/audio/generated"
if not os.path.exists(output_dir):
    os.makedirs(output_dir)

js_mapping = "window.TEST_AUDIO_MAP = {\n"

for text in test_strings:
    hash_object = hashlib.md5(text.encode('utf-8'))
    filename = "test_" + hash_object.hexdigest()[:10] + ".mp3"
    filepath = os.path.join(output_dir, filename)
    
    if not os.path.exists(filepath):
        print(f"Generating audio for: {text[:30]}...")
        tts = gTTS(text=text, lang='en', tld='com')
        tts.save(filepath)
        
    safe_text = text.replace('"', '\\"')
    safe_path = filepath.replace('\\', '/')
    js_mapping += '  "' + safe_text + '": "' + safe_path + '",\n'

js_mapping += "};\n"

with open("js/test_tts_map.js", "w", encoding="utf-8") as f:
    f.write(js_mapping)

print("Audio generation complete. Mapping saved to js/test_tts_map.js")
