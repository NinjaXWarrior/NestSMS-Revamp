import Image from "next/image";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { Text } from "@/components/common/layout";
import { Button } from "@/components/ui/button";

interface SubmitButtonProps {
  isLoading?: boolean;
  onWhatsAppClick: () => void;
}

export default function SubmitButton({ isLoading = false, onWhatsAppClick }: SubmitButtonProps) {
  return (
    <div className="flex flex-col items-center gap-4 md:flex-row">
      <Button
        type="submit"
        disabled={isLoading}
        className="group bg-primary-gradient hover:bg-primary-gradient-hover flex h-12 w-full items-center gap-2 rounded-full px-8 transition-colors disabled:cursor-not-allowed disabled:opacity-70 sm:w-fit"
      >
        {isLoading ? (
          <>
            <LoaderCircle className="size-4 animate-spin text-white" aria-hidden="true" />
            <Text variant="labelMedium" weight="semibold" className="text-base text-white">
              Sending…
            </Text>
          </>
        ) : (
          <>
            <Text variant="labelMedium" weight="semibold" className="text-base text-white">
              Get a Quote
            </Text>
            <ArrowRight
              className="size-5 text-white transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </>
        )}
      </Button>
      OR
      <Button
        type="button"
        disabled={isLoading}
        onClick={onWhatsAppClick}
        className="group flex h-12 w-full items-center gap-2 rounded-full bg-green-500 px-6 transition-colors hover:bg-green-600 disabled:cursor-not-allowed disabled:opacity-70 sm:w-fit"
      >
        <Text variant="labelMedium" weight="semibold" className="text-base text-white">
          WhatsApp Now
        </Text>
        <Image
          src="/images/shared/social/whatsapp.svg"
          alt=""
          width={20}
          height={20}
          className="size-5 text-white transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </Button>
    </div>
  );
}
