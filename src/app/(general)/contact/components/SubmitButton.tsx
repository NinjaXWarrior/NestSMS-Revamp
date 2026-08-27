import Icon from "@/components/common/icon";
import { Text } from "@/components/common/layout";
import { Button } from "@/components/ui/button";

export default function SubmitButton() {
  return (
    <div>
      <Button
        type="submit"
        className="group bg-primary hover:bg-primary flex h-12 items-center gap-2 rounded-full px-8 transition-colors"
      >
        <Text variant="labelMedium" weight="semibold" className="text-white">
          Get a Quote
        </Text>
        <Icon
          name="lucide:arrow-right"
          className="h-4 w-4 text-white transition-transform duration-200 group-hover:translate-x-1"
        />
      </Button>
    </div>
  );
}
