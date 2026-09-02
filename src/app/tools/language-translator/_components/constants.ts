export const API_URL = "http://10.0.3.121:3000/api/v1/translate";
export const API_KEY = "fc218eb040bfbcc4f4c2c40cad354e9ab5f46a0a3bdf8b6639d91a39bcf3d698";

export const LANGUAGES = [
  { code: "english", name: "English" },
  { code: "nepali", name: "Nepali" },
  { code: "hindi", name: "Hindi" },
  { code: "spanish", name: "Spanish" },
  { code: "french", name: "French" },
  { code: "german", name: "German" },
  { code: "chinese", name: "Chinese" },
  { code: "japanese", name: "Japanese" },
  { code: "korean", name: "Korean" },
] as const;

export const MAX_CHAR_LIMIT = 5000;
export const TRANSLATION_DEBOUNCE_MS = 1000;
export const HISTORY_LIMIT = 50;
