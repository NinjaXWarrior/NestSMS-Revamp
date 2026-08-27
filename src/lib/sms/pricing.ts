import { VAT_RATE } from "@/constants/sms-tools";

export interface SmsCostInput {
  /** Rs charged per billed segment, excluding VAT. */
  pricePerSms: number;
  /** Messages the customer sends per month. */
  monthlyVolume: number;
  /** Segments each message splits into — the unit carriers actually bill. */
  segments: number;
}

export interface SmsCost {
  /** Billed segments per month: one message of two parts costs two credits. */
  monthlyCredits: number;
  monthlyExVat: number;
  annualExVat: number;
  annualInclVat: number;
}

/**
 * Turns a message's segment count into what a year of sending it costs.
 *
 * Cost is driven by *segments*, not messages — the whole point of the length
 * calculator is that one character over the limit doubles this number.
 */
export function calculateSmsCost({
  pricePerSms,
  monthlyVolume,
  segments,
}: SmsCostInput): SmsCost {
  // An empty message still bills as one segment the moment it is sent, and a
  // zero here would quote the customer Rs 0 for a campaign.
  const billedSegments = Math.max(1, segments);
  const monthlyCredits = billedSegments * Math.max(0, monthlyVolume);
  const monthlyExVat = monthlyCredits * Math.max(0, pricePerSms);
  const annualExVat = monthlyExVat * 12;

  return {
    monthlyCredits,
    monthlyExVat,
    annualExVat,
    annualInclVat: annualExVat * (1 + VAT_RATE),
  };
}

/** Rs with thousands separators and two decimals, as the price panel shows it. */
export function formatRupees(amount: number): string {
  return amount.toLocaleString("en-NP", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
