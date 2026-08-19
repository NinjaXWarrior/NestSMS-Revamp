import { MessageTemplate, SampleCsvFile } from "./types";

export const MESSAGE_TEMPLATES: MessageTemplate[] = [
  {
    id: "order-confirmation",
    label: "Order Confirmation",
    content:
      "Dear customer, your order #12345 has been confirmed. Thank you for shopping with us!",
  },
  {
    id: "otp",
    label: "OTP Verification",
    content:
      "Your OTP is 482913. Please do not share it with anyone. Valid for 5 minutes.",
  },
  {
    id: "promotion",
    label: "Promotional Offer",
    content:
      "Get 20% off on all items this weekend! Use code WEEKEND20 at checkout. Hurry, offer ends soon.",
  },
];

export const SAMPLE_CSV_FILES: SampleCsvFile[] = [
  { id: "sample1", filename: "contacts1.csv" },
  { id: "sample2", filename: "contacts2.csv" },
  { id: "sample3", filename: "contacts3.csv" },
  { id: "sample3", filename: "contacts3.csv" },
];
