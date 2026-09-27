import Icon from "@/components/common/icon";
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
        className="group bg-primary hover:bg-primary flex h-12 w-full items-center gap-2 rounded-full px-8 transition-colors disabled:cursor-not-allowed disabled:opacity-70 sm:w-fit"
      >
        {isLoading ? (
          <>
            <Icon name="lucide:loader-circle" className="h-4 w-4 animate-spin text-white" />
            <Text variant="labelMedium" weight="semibold" className="text-base text-white">
              Sending…
            </Text>
          </>
        ) : (
          <>
            <Text variant="labelMedium" weight="semibold" className="text-base text-white">
              Get a Quote
            </Text>
            <Icon
              name="lucide:arrow-right"
              className="size-5 text-white transition-transform duration-200 group-hover:translate-x-1"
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
        <Icon
          name="logos:whatsapp-icon"
          className="size-5 text-white transition-transform duration-200 group-hover:translate-x-1"
        />
      </Button>
    </div>
  );
}
