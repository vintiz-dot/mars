import re

with open('test.htm', 'r', encoding='utf-8', errors='ignore') as f:
    content = f.read()

# Replace ExamView generic media links with bold native audio buttons targeting root directory
new_content = re.sub(
    r"<a\s+href='[^']*?(look_ev1_bre_\d+\.mp3)'><img[^>]+></a>",
    r'<br><button type="button" class="audio-btn" style="width:80px;height:80px;font-size:40px;margin:20px 0;box-shadow: 0 10px 30px rgba(111,172,213,0.5);" onclick="new Audio(\'\1\').play()">🔊</button>',
    content
)

with open('test.htm', 'w', encoding='utf-8') as f:
    f.write(new_content)

print(f"Replaced {len(content) - len(new_content)} diff chars.")
