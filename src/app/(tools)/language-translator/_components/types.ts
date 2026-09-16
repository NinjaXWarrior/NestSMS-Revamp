export interface HistoryState {
  text: string;
  timestamp: number;
}

export interface Language {
  code: string;
  name: string;
}

export interface TranslationResponse {
  targetLang: string;
  translatedText: string;
}
