import re

# Read the maternity-app.tsx file
file_path = "maternity-app.tsx"
with open(file_path, "r", encoding="utf-8") as file:
    content = file.read()

# Regex to find displayable text inside JSX tags (h1, p, span, Button, etc.)
pattern = r">(.*?)<"

# Extract text (ignoring empty or whitespace-only matches)
texts = [match.strip() for match in re.findall(pattern, content) if match.strip()]

# Save extracted text to a new file
with open("extracted_texts.txt", "w", encoding="utf-8") as file:
    for text in texts:
        file.write(text + "\n")

print("Extracted text saved in extracted_texts.txt")
