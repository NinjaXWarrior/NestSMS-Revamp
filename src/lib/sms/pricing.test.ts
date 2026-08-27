import { describe, expect, test } from "bun:test";
import { calculateSmsCost, formatRupees } from "./pricing";

describe("calculateSmsCost", () => {
  test("quotes a single-segment campaign at price x volume", () => {
    const cost = calculateSmsCost({
      pricePerSms: 0.8,
      monthlyVolume: 5000,
      segments: 1,
    });

    expect(cost.monthlyCredits).toBe(5000);
    expect(cost.monthlyExVat).toBe(4000);
    expect(cost.annualExVat).toBe(48000);
    expect(cost.annualInclVat).toBeCloseTo(54240, 2);
  });

  test("doubles the bill when the message splits in two", () => {
    const single = calculateSmsCost({
      pricePerSms: 0.8,
      monthlyVolume: 5000,
      segments: 1,
    });
    const split = calculateSmsCost({
      pricePerSms: 0.8,
      monthlyVolume: 5000,
      segments: 2,
    });

    expect(split.annualExVat).toBe(single.annualExVat * 2);
  });

  test("bills an unsent (zero-segment) message as one segment", () => {
    const cost = calculateSmsCost({
      pricePerSms: 0.8,
      monthlyVolume: 100,
      segments: 0,
    });

    expect(cost.monthlyCredits).toBe(100);
  });
});

test("formatRupees always shows two decimals", () => {
  expect(formatRupees(54240)).toBe("54,240.00");
});
