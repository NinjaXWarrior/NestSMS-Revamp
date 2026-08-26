import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { Text } from "@/components/common/layout";
import { ContactFormValues } from "@/types/Contact";
import UnderlineInput from "./UnderlineInput";

interface FormFieldsProps {
  register: UseFormRegister<ContactFormValues>;
  errors: FieldErrors<ContactFormValues>;
}

export default function FormFields({ register, errors }: FormFieldsProps) {
  return (
    <div className="flex flex-col gap-6">
      <Text variant="heading4" weight="semibold" className="text-slate-900">
        Share us your details<span className="ml-1 text-red-500">*</span>
      </Text>
      <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
        <UnderlineInput
          type="text"
          placeholder="Full Name*"
          error={errors.fullName?.message}
          {...register("fullName", { required: "Full name is required" })}
        />
        <UnderlineInput
          type="text"
          placeholder="Organisation*"
          error={errors.organisation?.message}
          {...register("organisation", {
            required: "Organisation is required",
          })}
        />
        <UnderlineInput
          type="email"
          placeholder="Email*"
          error={errors.email?.message}
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Enter a valid email address",
            },
          })}
        />
        <UnderlineInput
          type="tel"
          placeholder="Phone Number*"
          rightIcon="lucide:chevron-down"
          error={errors.phone?.message}
          {...register("phone", {
            required: "Phone number is required",
            pattern: {
              value: /^[\d+\-\s()]{7,}$/,
              message: "Enter a valid phone number",
            },
          })}
        />
        <div className="sm:col-span-2">
          <UnderlineInput
            as="textarea"
            placeholder="Message*"
            className="min-h-60"
            error={errors.message?.message}
            {...register("message", { required: "Message is required" })}
          />
        </div>
      </div>
    </div>
  );
}
