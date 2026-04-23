with open('test.htm', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace the literal backslashes that were accidentally injected
content = content.replace(r"new Audio(\'look_ev1_bre_", "new Audio('look_ev1_bre_")
content = content.replace(r".mp3\').play()", ".mp3').play()")

with open('test.htm', 'w', encoding='utf-8') as f:
    f.write(content)

print("Fixed syntax errors.")
