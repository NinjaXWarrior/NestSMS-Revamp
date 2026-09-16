import { FaqItem } from "@/types/FAQ";

export const SMS_LENGTH_FAQ: FaqItem[] = [
  {
    id: "item-1",
    question: "What is the standard character limit for a single SMS?",
    answer: `
      <p>
        A standard SMS using GSM-7 encoding using the standard Latin alphabet, numbers, and basic punctuation allows up to 160 characters per message credit.
      </p>
    `,
  },
  {
    id: "item-2",
    question: "Do line breaks and spaces count toward the character limit?",
    answer: `
      <p>
        Yes. Every space and line break counts toward your limit. In standard GSM-7 encoding, every line break and space counts as 1 character.
      </p>
    `,
  },
  {
    id: "item-3",
    question: "Does capital lettering affect my SMS character count?",
    answer: `
      <p>
        No. Uppercase and lowercase Latin letters both consume exactly 1 character slot in GSM-7 encoding. Capitalization does not trigger Unicode or increase your message segment costs.
      </p>
    `,
  },
  {
    id: "item-4",
    question: "How can I reduce link length in SMS campaigns?",
    answer: `
      <p>
        Convert long URLs into short links using a URL shortener. It removes unnecessary tracking parameters, saves SMS characters, and delivers a cleaner user experience.
      </p>
    `,
  },
  {
    id: "item-5",
    question: "Are SMS credits charged per recipient or per campaign?",
    answer: `
      <p>
        Credits are charged per segment per recipient. A 2-segment SMS to 1,000 contacts will require 2,000 credits, 1,000 recipients will receive 2 message parts from the network.
      </p>
    `,
  },
  {
    id: "item-6",
    question: "What is a Branded Sender ID and does it affect my SMS character count?",
    answer: `
      <p>
        A sender ID is a brand name instead of a mobile number that identifies your business. It appears in the sender header and does not consume any characters from your message body.
      </p>
    `,
  },
];
