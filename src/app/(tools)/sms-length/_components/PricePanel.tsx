import Link from "next/link";
import Input from "@/components/common/FormUI/Input";
import { FlexColumn, FlexRow, Text } from "@/components/common/layout";
import { Button } from "@/components/ui/button";
import {
  DEFAULT_MONTHLY_VOLUME,
  PRICE_PER_SMS_OPTIONS,
} from "@/constants/sms-tools";
import { calculateSmsCost, formatRupees } from "@/lib/sms/pricing";

/** One right-aligned figure in the cost summary. */
function CostRow({ label, value }: { label: string; value: string }) {
  return (
    <FlexRow className="items-center justify-between gap-4">
      <Text variant="paragraphSmall" className="text-slate-600">
        {label}
      </Text>
      <Text variant="labelMedium" weight="semibold" className="text-slate-900">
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
    <FlexColumn className="h-full justify-center gap-6 rounded-2xl bg-blue-100/60 p-6 lg:p-8">
      <Text
        as="h2"
        variant="heading4"
        weight="semibold"
        className="text-center text-slate-900"
      >
        Check SMS Price
      </Text>

      <FlexColumn className="items-center justify-center gap-4">
        <FlexRow className="flex-wrap items-center justify-between gap-3">
          <Text
            as="label"
            htmlFor="price-per-sms"
            variant="paragraphSmall"
            className="text-slate-700"
          >
            Price Per SMS (Rs.Ex VAT):
          </Text>
          <select
            id="price-per-sms"
            value={pricePerSms}
            onChange={event => onPriceChange(Number(event.target.value))}
            className="h-10 w-28 rounded-lg border-[1.5px] border-slate-200 bg-white px-3 text-sm text-slate-800 focus:border-blue-500 focus:outline-none"
          >
            {PRICE_PER_SMS_OPTIONS.map(price => (
              <option key={price} value={price}>
                {price.toFixed(2)}
              </option>
            ))}
          </select>
        </FlexRow>

        <FlexRow className="flex-wrap items-center justify-between gap-3">
          <Text
            as="label"
            htmlFor="monthly-volume"
            variant="paragraphSmall"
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
            onChange={event => onVolumeChange(Number(event.target.value))}
            className="w-28 border-slate-200 bg-white"
          />
        </FlexRow>
      </FlexColumn>

      <div className="h-px w-full bg-gray-300" />

      <FlexColumn className="gap-1 text-center">
        <Text variant="paragraphMedium" className="text-slate-700">
          Annual Cost (Incl. VAT)
        </Text>
        <Text
          as="p"
          variant="heading2"
          weight="bold"
          className="text-slate-900"
        >
          Rs {formatRupees(cost.annualInclVat)}
        </Text>
      </FlexColumn>

      <FlexColumn className="gap-2">
        <CostRow
          label="Monthly Cost (Ex VAT)"
          value={`Rs ${formatRupees(cost.monthlyExVat)}`}
        />
        <CostRow
          label="Annual Cost (Ex VAT)"
          value={`Rs ${formatRupees(cost.annualExVat)}`}
        />
        <CostRow
          label="Billed segments / month"
          value={cost.monthlyCredits.toLocaleString("en-NP")}
        />
      </FlexColumn>

      <FlexColumn className="mt-auto items-center gap-4">
        <Link href="/pricing">
          <Text
            variant="paragraphSmall"
            className="text-slate-600 underline underline-offset-2 hover:text-blue-700"
          >
            Check all volume rates
          </Text>
        </Link>
        <Button href="/contact" size="lg" className="w-full bg-slate-900">
          Get Started
        </Button>
      </FlexColumn>
    </FlexColumn>
  );
}
