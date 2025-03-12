import json
import requests
import re
import time

# LibreTranslate API URL (use another free server if needed)
API_URL = "https://libretranslate.com/translate"

# Read the translations.ts file
with open("translations.ts", "r", encoding="utf-8") as file:
    content = file.read()

# Extract only the JSON part using regex
match = re.search(r"const translations = (\{.*\});\s*export default translations;", content, re.DOTALL)
if not match:
    raise ValueError("❌ ERROR: Could not extract JSON from translations.ts")

json_data = match.group(1)  # Extract JSON portion

# Convert extracted JSON text to Python dictionary
translations = json.loads(json_data)

# Get keys that need translation (where value is "ERROR")
texts_to_translate = {key: value for key, value in translations["gu"].items() if value == "ERROR"}

# Function to translate text with retries
def translate_text(text, target_lang="gu", retries=3):
    for attempt in range(retries):
        try:
            response = requests.post(API_URL, data={"q": text, "source": "en", "target": target_lang, "format": "text"})
            print(f"🔹 API Response: {response.text}")  # Debugging output
            if response.status_code == 200:
                return response.json().get("translatedText", "ERROR")  # Ensure it extracts correctly
        except Exception as e:
            print(f"❌ Error: {e}")
        time.sleep(3)  # Wait before retrying
    return "ERROR"


# Translate in small batches (to avoid rate limits)
batch_size = 5
keys = list(texts_to_translate.keys())

for i in range(0, len(keys), batch_size):
    batch_keys = keys[i:i+batch_size]
    batch_texts = [translations["en"][key] for key in batch_keys]

    print(f"🔄 Translating batch {i//batch_size + 1}...")

    translated_texts = []
    for text in batch_texts:
        translated_texts.append(translate_text(text))

    for key, translation in zip(batch_keys, translated_texts):
        if translation != "ERROR":
            translations["gu"][key] = translation  # Update only if translation was successful

# Convert back to TypeScript format
updated_content = f"const translations = {json.dumps(translations, indent=2, ensure_ascii=False)};\n\nexport default translations;"

# Save updated translations.ts file
with open("translations.ts", "w", encoding="utf-8") as file:
    file.write(updated_content)

print("✅ Translation completed successfully! 🎉")
