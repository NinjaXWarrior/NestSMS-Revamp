import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { Text } from "@/components/common/layout";
import type { ContactFormSchema } from "@/lib/validations/contact-us";
import UnderlineInput from "./UnderlineInput";

interface FormFieldsProps {
  register: UseFormRegister<ContactFormSchema>;
  errors: FieldErrors<ContactFormSchema>;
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
          autoComplete="name"
          error={errors.fullName?.message}
          {...register("fullName")}
        />
        <UnderlineInput
          type="text"
          placeholder="Organisation*"
          autoComplete="organization"
          error={errors.organisation?.message}
          {...register("organisation")}
        />
        <UnderlineInput
          type="email"
          placeholder="Email*"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email")}
        />
        <UnderlineInput
          type="tel"
          placeholder="Phone Number*"
          autoComplete="tel"
          error={errors.phone?.message}
          {...register("phone")}
        />
        <div className="sm:col-span-2">
          <UnderlineInput
            as="textarea"
            placeholder="Message*"
            className="min-h-60"
            error={errors.message?.message}
            {...register("message")}
          />
        </div>
      </div>
    </div>
  );
}
