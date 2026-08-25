"use server";

import { xai } from "@ai-sdk/xai";
import { generateText } from "ai";

export async function translateTextWithGemini(
  text: string,
  fromLang: string,
  toLang: string
): Promise<string> {
  if (!text || !text.trim()) return "";

  const apiKey = process.env.XAI_API_KEY;
  if (!apiKey) {
    console.error("XAI_API_KEY is not set in environment variables.");
    return "Translation service is currently unavailable (Missing API Key).";
  }

  // Create the translation prompt
  const prompt = `Translate the following text from ${fromLang} to ${toLang}. Provide ONLY the final translated text. Do not include markdown, explanations, or quotes.\n\nText: ${text}`;

  try {
    const { text: translatedText } = await generateText({
      model: xai.responses("grok-4.6", {
        apiKey,
      }),
      prompt,
    });

    if (!translatedText || !translatedText.trim()) {
      console.error("No translation returned from Grok");
      return "Translation returned empty. Please try again.";
    }

    return translatedText.trim();
  } catch (error) {
    console.error("Translation error:", error);
    if (error instanceof Error) {
      return `Translation failed: ${error.message}`;
    }
    return "An error occurred during translation. Please try again.";
  }
}
