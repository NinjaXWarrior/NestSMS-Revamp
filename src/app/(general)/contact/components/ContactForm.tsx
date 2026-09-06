"use client";

import { useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import ReCAPTCHA from "react-google-recaptcha";
import { useForm, useWatch } from "react-hook-form";
import Icon from "@/components/common/icon";
import { PRICING_PLANS } from "@/constants/home";
import { contactFormSchema, type ContactFormSchema } from "@/lib/validations/contact";
import { PricingPlan } from "@/types/home";
import FormFields from "./FormFields";
import SubmitButton from "./SubmitButton";
import TierSelector from "./TierSelector";

export default function ContactForm() {
  const tiers: Pick<PricingPlan, "id" | "name">[] = PRICING_PLANS;
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormSchema>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      tier: "custom",
      captchaToken: "",
    },
  });

  // useWatch, not watch(): the React Compiler is enabled and cannot safely
  // memoize watch()'s return value.
  const selectedTier = useWatch({ control, name: "tier" });

  const handleFormSubmit = async (data: ContactFormSchema) => {
    setSubmitStatus("idle");
    setServerError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        setServerError(result.error ?? "Something went wrong. Please try again.");
        setSubmitStatus("error");
        return;
      }

      setSubmitStatus("success");
      reset({ tier: "custom", captchaToken: "" });
      recaptchaRef.current?.reset();
    } catch {
      setServerError("Network error. Please check your connection and try again.");
      setSubmitStatus("error");
    }
  };

  const onFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void handleSubmit(handleFormSubmit)(e);
  };

  // const handleCaptchaChange = (token: string | null) => {
  //   setValue("captchaToken", token ?? "", { shouldValidate: true });
  // };

  // const handleCaptchaExpired = () => {
  //   setValue("captchaToken", "", { shouldValidate: true });
  // };

  return (
    <form onSubmit={onFormSubmit} className="flex flex-col gap-10" noValidate>
      <FormFields register={register} errors={errors} />

      <TierSelector
        tiers={tiers}
        selectedTier={selectedTier}
        onSelect={(tier) => setValue("tier", tier, { shouldValidate: true })}
      />

      {/* Google reCAPTCHA v2 Checkbox */}

      {/* Success banner */}
      {submitStatus === "success" && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-lg border border-green-200 bg-green-50 px-5 py-4"
        >
          <Icon name="lucide:circle-check" className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
          <p className="text-sm leading-relaxed text-green-700">
            <strong>Message sent!</strong> We&apos;ve sent our company profile to your inbox. Our
            team will be in touch within 1–2 business days.
          </p>
        </div>
      )}

      {/* Error banner */}
      {submitStatus === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 px-5 py-4"
        >
          <Icon name="lucide:circle-x" className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
          <p className="text-sm leading-relaxed text-red-700">{serverError}</p>
        </div>
      )}

      <SubmitButton isLoading={isSubmitting} />
    </form>
  );
}
