/**
 * Groq AI Translation and Grammar Correction Service
 */

const GROQ_API_KEY = process.env.NEXT_PUBLIC_GROQ;
const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

export interface TranslationRequest {
  text: string;
  sourceLang: string;
  targetLang: string;
  correctionsOnly?: boolean;
}

export interface TranslationResponse {
  translatedText: string;
  error?: string;
}

/**
 * Translate text or correct grammar using Groq AI
 */
export async function translateWithGroq({
  text,
  sourceLang,
  targetLang,
  correctionsOnly = false,
}: TranslationRequest): Promise<TranslationResponse> {
  if (!text.trim()) {
    return { translatedText: "" };
  }

  if (!GROQ_API_KEY) {
    return {
      translatedText: text,
      error: "Groq API key is not configured",
    };
  }

  try {
    let systemPrompt: string;
    let userPrompt: string;

    if (correctionsOnly) {
      // Grammar correction mode - no language translation
      systemPrompt = `You are a professional grammar and spelling correction assistant. Your task is to correct grammatical errors, spelling mistakes, and improve sentence structure while maintaining the original language and meaning. Do not translate the text to another language. Only fix errors and improve clarity.`;

      userPrompt = `Please correct any grammar, spelling, and punctuation errors in the following text. Keep the same language and meaning:\n\n${text}`;
    } else {
      // Translation mode
      systemPrompt = `You are a professional translator. Translate text accurately from ${sourceLang} to ${targetLang}. Maintain the tone, context, and meaning. Provide only the translation without explanations.`;

      userPrompt = `Translate this text from ${sourceLang} to ${targetLang}:\n\n${text}`;
    }

    const response = await fetch(GROQ_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "whisper-large-v3-turbo",
        messages: [
          {
            role: "system",
            content: systemPrompt,
          },
          {
            role: "user",
            content: userPrompt,
          },
        ],
        temperature: 0.3,
        max_tokens: 1000,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        errorData.error?.message || `API request failed with status ${response.status}`,
      );
    }

    const data = await response.json();
    const translatedText = data.choices?.[0]?.message?.content?.trim() || text;

    return { translatedText };
  } catch (error) {
    console.error("Translation error:", error);
    return {
      translatedText: text,
      error: error instanceof Error ? error.message : "Translation failed",
    };
  }
}
