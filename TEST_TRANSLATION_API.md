# Translation API Integration Test

## Configuration

**API Endpoint:** `http://10.0.3.121:3000/api/v1/translate`

**API Key:** `fc218eb040bfbcc4f4c2c40cad354e9ab5f46a0a3bdf8b6639d91a39bcf3d698`

## Request Format

```json
POST http://10.0.3.121:3000/api/v1/translate

Headers:
{
  "Content-Type": "application/json",
  "x-api-key": "fc218eb040bfbcc4f4c2c40cad354e9ab5f46a0a3bdf8b6639d91a39bcf3d698"
}

Body:
{
  "text": "Hello",
  "targetLang": "nepali"
}
```

## Response Format

```json
{
  "targetLang": "nepali",
  "translatedText": "नमस्ते"
}
```

## Supported Languages

The system now uses **full language names** instead of short codes:

- `"english"` - English
- `"nepali"` - Nepali
- `"hindi"` - Hindi
- `"spanish"` - Spanish
- `"french"` - French
- `"german"` - German
- `"chinese"` - Chinese
- `"japanese"` - Japanese
- `"korean"` - Korean

## Example Requests

### English to Nepali

```bash
curl -X POST http://10.0.3.121:3000/api/v1/translate \
  -H "Content-Type: application/json" \
  -H "x-api-key: fc218eb040bfbcc4f4c2c40cad354e9ab5f46a0a3bdf8b6639d91a39bcf3d698" \
  -d '{
    "text": "Hello",
    "targetLang": "nepali"
  }'
```

Expected Response:

```json
{
  "targetLang": "nepali",
  "translatedText": "नमस्ते"
}
```

### English to Hindi

```bash
curl -X POST http://10.0.3.121:3000/api/v1/translate \
  -H "Content-Type: application/json" \
  -H "x-api-key: fc218eb040bfbcc4f4c2c40cad354e9ab5f46a0a3bdf8b6639d91a39bcf3d698" \
  -d '{
    "text": "Hello",
    "targetLang": "hindi"
  }'
```

## Frontend Implementation

### Constants Updated

```typescript
// constants.ts
export const LANGUAGES = [
  { code: "english", name: "English" },
  { code: "nepali", name: "Nepali" },
  { code: "hindi", name: "Hindi" },
  // ... etc
];
```

### State Initialization

```typescript
// TranslatorClient.tsx
const [sourceLang, setSourceLang] = useState("english");
const [targetLang, setTargetLang] = useState("nepali");
```

### API Request

```typescript
// useTranslation.ts
body: JSON.stringify({
  text: inputText,
  targetLang, // Full name like "nepali", "english"
});
```

### Response Handling

```typescript
// useTranslation.ts
interface TranslationResponse {
  targetLang: string;
  translatedText: string;
}

const data: TranslationResponse = await response.json();
return data.translatedText;
```

## Testing Checklist

- [ ] Verify language selector shows full names (English, Nepali, Hindi)
- [ ] Check that API request sends full language name in targetLang
- [ ] Confirm response contains translatedText field
- [ ] Test translation from English to Nepali
- [ ] Test translation from English to Hindi
- [ ] Test language swap functionality
- [ ] Verify error handling for failed translations
- [ ] Check debounce works (1 second delay)
- [ ] Confirm no lag while typing

## Changes Made

1. ✅ Updated `LANGUAGES` array to use full names as codes
2. ✅ Changed default languages from "en"/"ne" to "english"/"nepali"
3. ✅ Updated `TranslationResponse` interface to match backend
4. ✅ Fixed response parsing to use `translatedText` field
5. ✅ Ensured LanguageSelector uses full language names
