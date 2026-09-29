import Link from "next/link";
import Input from "@/components/common/FormUI/Input";
import { FlexColumn, FlexRow, Text } from "@/components/common/layout";
import { Button } from "@/components/ui/button";
import { DEFAULT_MONTHLY_VOLUME, PRICE_PER_SMS_OPTIONS } from "@/constants/sms-tools";
import { calculateSmsCost, formatRupees } from "@/lib/sms/pricing";

/** One right-aligned figure in the cost summary. */
function CostRow({ label, value }: { label: string; value: string }) {
  return (
    <FlexRow className="items-center justify-between gap-4">
      <Text variant="paragraphXSmall" weight={"medium"} className="text-[#374151]">
        {label}
      </Text>
      <Text variant="paragraphSmall" weight="medium" className="text-[#131313]">
        {value}
      </Text>
    </FlexRow>
  );
}

interface PricePanelProps {
  pricePerSms: number;
  onPriceChange: (price: number) => void;
  monthlyVolume: number;
  onVolumeChange: (volume: number) => void;
  /** Segments the current message bills as — the multiplier on every figure. */
  segments: number;
}

/**
 * Turns the segment count into money.
 *
 * Everything here is driven by `segments`, so editing the message above moves
 * the annual figure — which is the entire argument for keeping copy inside one
 * segment.
 */
export default function PricePanel({
  pricePerSms,
  onPriceChange,
  monthlyVolume,
  onVolumeChange,
  segments,
}: PricePanelProps) {
  const cost = calculateSmsCost({ pricePerSms, monthlyVolume, segments });

  return (
    <FlexColumn className="h-full justify-center gap-4 rounded-b-xl bg-[#E0F2FE] p-6 lg:rounded-r-2xl! lg:rounded-b-none lg:p-8">
      <Text
        as="h2"
        variant="heading4"
        weight="semibold"
        className="text-center text-slate-900 sm:text-[20px]!"
      >
        Check SMS Price
      </Text>

      <FlexColumn className="items-center justify-center gap-3">
        <FlexRow className="flex-wrap items-center justify-between gap-3">
          <Text
            as="label"
            htmlFor="price-per-sms"
            variant="paragraphXSmall"
            weight={"medium"}
            className="text-slate-700"
          >
            Price Per SMS (Rs.Ex VAT):
          </Text>
          <select
            id="price-per-sms"
            value={pricePerSms}
            onChange={(event) => onPriceChange(Number(event.target.value))}
            className="focus:border-primary h-9 w-25 rounded-lg border-[1.5px] border-slate-200 bg-white px-3 text-sm text-slate-800 focus:outline-none"
          >
            {PRICE_PER_SMS_OPTIONS.map((price) => (
              <option key={price} value={price}>
                {price.toFixed(2)}
              </option>
            ))}
          </select>
        </FlexRow>

        <FlexRow className="flex-wrap items-center justify-between gap-3">
          <Text
            as="label"
            htmlFor="price-per-sms"
            variant="paragraphXSmall"
            weight={"medium"}
            className="text-slate-700"
          >
            Monthly Message Volume:
          </Text>
          <Input
            id="monthly-volume"
            type="number"
            min={0}
            inputMode="numeric"
            value={monthlyVolume}
            placeholder={String(DEFAULT_MONTHLY_VOLUME)}
            onChange={(event) => onVolumeChange(Number(event.target.value))}
            className="h-9 w-25 border-slate-200 bg-white"
          />
        </FlexRow>
      </FlexColumn>

      <div className="h-px w-full bg-[#9CA3AF]/33" />

      <FlexColumn className="mt-1 gap-2 text-center">
        <Text variant="paragraphMedium" className="text-[#1E2423]">
          Annual Cost (Incl. VAT)
        </Text>
        <Text
          as="p"
          variant="heading2"
          weight="semibold"
          className="text-[#1E2423] md:text-[36px]!"
        >
          Rs {formatRupees(cost.annualInclVat)}
        </Text>
      </FlexColumn>

      <FlexColumn className="mt-1 gap-2">
        <CostRow label="Monthly Cost (Ex VAT)" value={`Rs ${formatRupees(cost.monthlyExVat)}`} />
        <CostRow label="Annual Cost (Ex VAT)" value={`Rs ${formatRupees(cost.annualExVat)}`} />
      </FlexColumn>

      <FlexColumn className="mt-auto items-center gap-4">
        <Link href="/pricing">
          <Text
            variant="paragraphSmall"
            className="hover:text-primary text-[#1E2423] underline underline-offset-2"
          >
            Check all volume rates
          </Text>
        </Link>
        <Button href="/contact-us" size="lg" className="w-full bg-[#1E2423]">
          Get Started
        </Button>
      </FlexColumn>
    </FlexColumn>
  );
}
