import { FaqItem } from "@/types/FAQ";

export const LANGUAGE_TRANSLATOR_FAQ: FaqItem[] = [
  {
    id: "item-1",
    question: "How do I convert English text into Nepali Devanagari?",
    answer: `
      <p>
        Simply type or paste your English text into the input field.
        The tool will automatically translate your message into clear Nepali Devanagari script in real time while tracking your SMS length.
      </p>
    `,
  },
  {
    id: "item-2",
    question: "Why does the character limit drop when translating to Nepali?",
    answer: `
      <p>
        Nepali text uses Devanagari script, which requires Unicode encoding.
        Unicode limits a single SMS segment to 70 characters, so translated messages reach multi-segment limits faster.
      </p>
    `,
  },
  {
    id: "item-3",
    question: "How does the tool handle numbers and digits?",
    answer: `
      <p>
        Numbers are preserved accurately and translated into Nepali Devanagari digits so your prices and dates stay clear.
        The counter includes these digits in your total character count.
      </p>
    `,
  },
  {
    id: "item-4",
    question: "What is the difference between Romanized Nepali and Devanagari?",
    answer: `
      <p>
        Romanized Nepali uses English letters to represent Nepali sounds, while Devanagari is the official native script, and our tool converts text directly into proper Devanagari script.
      </p>
    `,
  },
  {
    id: "item-5",
    question: "How fast is the translation and counting process?",
    answer: `
      <p>
        The process happens immediately as you type or paste your text.
        The live counter updates without delays, allowing you to quickly polish and finalize your SMS copy.
      </p>
    `,
  },
  {
    id: "item-6",
    question: "Are my translated messages stored or kept private?",
    answer: `
      <p>
        Drafted text and translations are processed instantly in your browser session and are never saved or stored on external servers for privacy and confidentiality.
      </p>
    `,
  },
];
