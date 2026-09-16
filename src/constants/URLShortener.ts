import { FaqItem } from "@/types/FAQ";

export const URL_SHORTENER_FAQ: FaqItem[] = [
  {
    id: "item-1",
    question: "What is the difference between GSM-7 and Unicode (UCS-2) encoding?",
    answer: `
      <p>
        GSM-7 is a 7-bit standard for English text, allowing 160 characters per SMS.
        Unicode (UCS-2) supports non-Latin scripts like Nepali and emojis but reduces the limit to 70 characters per message.
      </p>
    `,
  },
  {
    id: "item-2",
    question: "Why do extended symbols like [ ] { } count as 2 characters?",
    answer: `
      <p>
        Symbols like <strong>[ ] { }</strong> and carets belong to the GSM extension table.
        They require an invisible escape character in standard GSM encoding, using up two character slots instead of one.
      </p>
    `,
  },
  {
    id: "item-3",
    question: "Why did my 80-character English text charge me 2 SMS credits?",
    answer: `
      <p>
        Your text likely contained a hidden Unicode character like a smart quote or emoji.
        This triggered Unicode mode with a 70-character limit, splitting your 80-character message into two parts.
      </p>
    `,
  },
  {
    id: "item-4",
    question: "Why are multi-part Unicode messages split at 67 characters instead of 70?",
    answer: `
      <p>
        Similar to GSM, multi-part Unicode messages reserve 3 character slots (6 bytes of UDH data) per segment to join the message parts together, leaving 67 readable characters per credit segment.
      </p>
    `,
  },
  {
    id: "item-5",
    question: "Is there any way to send Nepali text using 160 characters per SMS?",
    answer: `
      <p>
        No. Cellular network standards require UCS-2 Unicode for Devanagari script.
        To use 160 characters per credit, you must write in Romanized Nepali using the standard Latin alphabet.
      </p>
    `,
  },
  {
    id: "item-6",
    question: "Can basic feature phones in Nepal display Unicode Devanagari text?",
    answer: `
      <p>
        Modern smartphones display Devanagari perfectly, but older feature phones lacking Unicode font rendering may show unreadable boxes (□□□) or question marks (???) instead of text.
      </p>
    `,
  },
];
