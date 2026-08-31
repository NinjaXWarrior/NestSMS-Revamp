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
        <UnderlineInput type="text" name="fullName" placeholder="Full Name*" required />
        <UnderlineInput type="text" name="organisation" placeholder="Organisation*" required />
        <UnderlineInput type="email" name="email" placeholder="Email*" required />
        <UnderlineInput type="tel" name="phone" placeholder="Phone Number*" required />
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
