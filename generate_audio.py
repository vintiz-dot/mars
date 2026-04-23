import hashlib
import os
import re
from gtts import gTTS

# All the English strings to be spoken in the app
strings_to_generate = [
    # Vocab
    "Boy", "Girl", "Man", "Woman", "Classmate", "Friend", "Student", "Teacher", 
    "Museum", "Dinosaur", "Trip", "Insect", "Jellyfish", "Kiwi", "Lamp",
    
    # Story Module
    "A man is a grown-up boy! A woman is a grown-up girl!",
    "Hello! I am a classmate.",
    "You are a student! The kids in your class are your classmates.",
    "Time to draw in your notebook! Draw your classroom. It doesn't have to be perfect or beautiful—just have fun! Draw your teacher. Draw 7 classmates. Draw a friend. Draw someone who is a classmate AND a friend. Then draw your best friend (bạn thân)!",
    
    # Evaluate Module (bug sentences)
    "She's a boy.",
    "He's a woman.",
    "He's a teacher.",
    "She's my brother.",
    "Is she a teacher? Yes, he is.",
    "Who's this? She's my friend.",
    
    # Evaluate Module (corrections)
    "He's a boy.",
    "He's a man.",
    "She's a teacher.",
    "She's my sister.",
    "Is she a teacher? Yes, she is.",
    "Who's this? He's my friend.",
    
    # Analyze sentences
    "She's surprised! She's a student.",
    "He's painting. He's a student.",
    "She's happy! She's my friend.",
    "She's reading. She's a teacher.",
    "She's happy! She's on a trip.",
    
    # Create module sentences (joined with space, including punctuation)
    "He's a student .",
    "She's a teacher .",
    "She's my friend .",
    "He's a man .",
    "Is she a student ?",
    "He's my classmate ."
]

def sanitize_filename(text):
    # Simple hash to avoid long or invalid filenames
    hash_object = hashlib.md5(text.encode('utf-8'))
    return hash_object.hexdigest() + ".mp3"

output_dir = "assets/audio/generated"
if not os.path.exists(output_dir):
    os.makedirs(output_dir)

js_mapping = "window.TTS_AUDIO_MAP = {\n"

for text in strings_to_generate:
    filename = sanitize_filename(text)
    filepath = os.path.join(output_dir, filename)
    
    # Replace (bạn thân) before speaking if needed, but gTTS handles it gracefully
    speak_text = text.replace("(bạn thân)", "ban tan")
    
    if not os.path.exists(filepath):
        print(f"Generating audio for: {text[:30]}...")
        tts = gTTS(text=speak_text, lang='en', tld='com') # en-us accent
        tts.save(filepath)
    else:
        print(f"Skipping existing audio for: {text[:30]}...")
        
    safe_text = text.replace('"', '\\"')
    safe_path = filepath.replace('\\', '/')
    js_mapping += '  "' + safe_text + '": "' + safe_path + '",\n'

js_mapping += "};\n"

with open("js/tts_map.js", "w", encoding="utf-8") as f:
    f.write(js_mapping)

print("Audio generation complete. Mapping saved to js/tts_map.js")
