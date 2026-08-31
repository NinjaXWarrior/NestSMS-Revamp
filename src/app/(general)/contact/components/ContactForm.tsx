"use client";

import { useForm, useWatch } from "react-hook-form";
import { PRICING_PLANS } from "@/constants/home";
import { ContactFormValues } from "@/types/Contact";
import { PricingPlan } from "@/types/home";
import FormFields from "./FormFields";
import SubmitButton from "./SubmitButton";
import TierSelector from "./TierSelector";

export default function ContactForm() {
  const tiers: Pick<PricingPlan, "id" | "name">[] = PRICING_PLANS;

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<ContactFormValues>({
    defaultValues: { tier: "custom" },
  });

  // useWatch, not watch(): the React Compiler is enabled and cannot safely
  // memoize watch()'s return value.
  const selectedTier = useWatch({ control, name: "tier" });

  // ponytail: validates, then deliberately does nothing — there is no endpoint
  // yet. Give this body a submit call (route handler or src/services/) and add
  // isSubmitting back for the pending state once one exists.
  const onSubmit = handleSubmit(() => {});

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-10" noValidate>
      <FormFields register={register} errors={errors} />
      <TierSelector
        tiers={tiers}
        selectedTier={selectedTier}
        onSelect={(tier) => setValue("tier", tier)}
      />
      <SubmitButton />
    </form>
  );
}
