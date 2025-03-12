import json

# Read extracted text
with open("extracted_texts.txt", "r", encoding="utf-8") as file:
    texts = [line.strip() for line in file.readlines() if line.strip()]

# Generate keys automatically (camelCase format)
def generate_key(text):
    return "_".join(text.lower().replace("'", "").split())[:30]  # Limit key length

translations = {
    "en": {generate_key(text): text for text in texts},
    "gu": {generate_key(text): "TRANSLATE_ME" for text in texts}  # Placeholder for Gujarati
}

# Convert to TypeScript file format
ts_content = "const translations = " + json.dumps(translations, indent=2, ensure_ascii=False) + ";\n\nexport default translations;"

# Save as translations.ts
with open("translations.ts", "w", encoding="utf-8") as file:
    file.write(ts_content)

print("translations.ts created! Replace 'TRANSLATE_ME' with actual Gujarati translations.")
