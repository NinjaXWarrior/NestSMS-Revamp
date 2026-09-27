"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { GoogleReCaptchaProvider, useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { useForm, useWatch } from "react-hook-form";
import Icon from "@/components/common/icon";
import { PRICING_PLANS } from "@/constants/home";
import { contactFormSchema, type ContactFormSchema } from "@/lib/validations/contact-us";
import { PricingPlan } from "@/types/home";
import FormFields from "./FormFields";
import SubmitButton from "./SubmitButton";
import TierSelector from "./TierSelector";

function ContactFormInner() {
  const tiers: Pick<PricingPlan, "id" | "name">[] = PRICING_PLANS;
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const { executeRecaptcha } = useGoogleReCaptcha();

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

  const selectedTier = useWatch({ control, name: "tier" });

  const handleFormSubmit = async (data: ContactFormSchema) => {
    setSubmitStatus("idle");
    setServerError("");

    if (!executeRecaptcha) {
      setServerError("reCAPTCHA has not loaded yet. Please try again.");
      setSubmitStatus("error");
      return;
    }

    try {
      const token = await executeRecaptcha("contact_form");
      data.captchaToken = token;

      const response = await fetch("/api/contact-us", {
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
    } catch {
      setServerError("Network error. Please check your connection and try again.");
      setSubmitStatus("error");
    }
  };

  const onFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void handleSubmit(handleFormSubmit)(e);
  };

  const handleWhatsApp = (data: ContactFormSchema) => {
    const message = `Hello, my name is ${data.fullName} from ${data.organisation}. My email is ${data.email} and phone number is ${data.phone}. ${data.message} - Tier: ${data.tier}`;
    const whatsappUrl = `https://wa.me/9779715111199?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const onWhatsAppClick = () => {
    void handleSubmit(handleWhatsApp)();
  };

  return (
    <form onSubmit={onFormSubmit} className="flex flex-col gap-10" noValidate>
      <FormFields register={register} errors={errors} />

      <TierSelector
        tiers={tiers}
        selectedTier={selectedTier}
        onSelect={(tier) => setValue("tier", tier, { shouldValidate: true })}
      />

      {/* Success banner */}
      {submitStatus === "success" && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-lg border border-green-200 bg-green-100 px-5 py-4"
        >
          <p className="leading-relaxed text-green-700">
            <>Message sent! </> We&apos;ve sent our company profile to your inbox. Our team will be
            in touch within 24 hrs.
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

      <SubmitButton isLoading={isSubmitting} onWhatsAppClick={onWhatsAppClick} />
    </form>
  );
}

export default function ContactForm() {
  return (
    <GoogleReCaptchaProvider reCaptchaKey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? ""}>
      <ContactFormInner />
    </GoogleReCaptchaProvider>
  );
}
