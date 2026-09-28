import { CharacterKind } from "@/lib/sms/encoding";
import { SmsTemplate } from "@/types/sms-tools";

/**
 * Starter messages for the SMS tools. The last one is deliberately Devanagari:
 * picking it is the fastest way to watch the encoding flip to UCS-2 and the
 * per-segment capacity collapse from 160 to 70.
 */
export const SMS_TEMPLATES: SmsTemplate[] = [
  {
    id: "promotional",
    label: "Promotional SMS",
    body: "Dashain Sale! Get 20% OFF on all items at [Brand Name]. Use code DASHAIN20 at checkout. Valid till Saturday.",
  },
  {
    id: "informational",
    label: "Informational SMS",
    body: "Reminder: [Brand Name] will be closed on Sunday for the public holiday. Normal hours resume Monday at 9 AM.",
  },
    {
    id: "otp",
    label: "OTP SMS",
    body: "482109 is your [Brand Name] verification code. It expires in 10 minutes. Do not share this code with anyone.",
  },
  {
    id: "transactional",
    label: "Transactional SMS",
    body: "Your order #48210 has been confirmed and will be delivered by Friday. Track it any time at nestsms.com.np/track.",
  },

  {
    id: "unicode",
    label: "Unicode SMS",
    body: "नमस्ते! तपाईंको अर्डर पुष्टि भयो। शुक्रबार सम्ममा डेलिभर हुनेछ।",
  },
];

export const UNICODE_CHECKER_PLACEHOLDER =
  "Type or paste your SMS here to see the encoding, segment count, and cost impact in real time.";

/**
 * Legend for the detailed-view grid. The `className` here is the single source
 * of truth for a character class's colour — the grid cells read the same map,
 * so a swatch can never drift from the cells it describes.
 */
export const CHARACTER_LEGEND: {
  kind: CharacterKind;
  className: string;
  description: string;
}[] = [
  {
    kind: "standard",
    className: "bg-sms-character-standard",
    description:
      "Standard character supported in basic 7-bit GSM message text.",
  },
  {
    kind: "extended",
    className: "bg-sms-character-extended",
    description: "Special symbol or character that takes up 2 character slots.",
  },
  {
    kind: "non-gsm",
    className: "bg-sms-character-non-gsm",
    description:
      "Non-GSM character that forces the message to use Unicode.",
  },
];

/**
 * Carriers stop reassembling a concatenated SMS after six parts, so this is the
 * ceiling the "Concatenated limit" badge counts against.
 */
export const MAX_CONCATENATED_SEGMENTS = 6;

/** Nepal VAT, applied on top of the ex-VAT price the calculator quotes. */
export const VAT_RATE = 0.13;

/** Rs per SMS, ex VAT. Volume discounts move a customer down this list. */
export const PRICE_PER_SMS_OPTIONS = [0.8, 0.75, 0.7, 0.65, 0.6, 0.55];

export const DEFAULT_MONTHLY_VOLUME = 5000;

export const SMS_LENGTH_PLACEHOLDER =
  "Type or paste your SMS here to see characters, segments, spare space, and cost in real time.";
