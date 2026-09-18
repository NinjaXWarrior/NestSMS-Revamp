import { FaqItem } from "@/types/FAQ";

export const URL_SHORTENER_FAQ: FaqItem[] = [
  {
    id: "item-1",
    question: "What is a custom link alias?",
    answer: `
      <p>
        A custom alias is the text at the end of your short link, for example,
        <strong>/dashain-offer</strong> or <strong>/festive-sale</strong>, that replaces random letters with readable words.
      </p>
    `,
  },
  {
    id: "item-2",
    question: "How many characters can I save with a short link?",
    answer: `
      <p>
        You can turn links that are 80 to 100+ characters long into short links under 20 characters, saving up to 80% of your link space.
      </p>
    `,
  },
  {
    id: "item-3",
    question: "What is the difference between the Web Shortener and the Dashboard Shortener?",
    answer: `
      <p>
        The free Web Shortener creates one quick link to save character space.
        The Dashboard Shortener generates unique tracking links for each recipient and provides deep analytics.
      </p>
    `,
  },
  {
    id: "item-4",
    question: "What recipient-level metrics can I see in the dashboard?",
    answer: `
      <p>
        You can see the recipient's phone number, assigned unique short link, click status,
        total click count, and the exact timestamp of their last click.
      </p>
    `,
  },
  {
    id: "item-5",
    question: "Can I pause or stop an active short link campaign using the dashboard shortener?",
    answer: `
      <p>
        Yes, campaign managers can manage, edit, or deactivate active short links directly from the actions menu in the dashboard table.
      </p>
    `,
  },
];