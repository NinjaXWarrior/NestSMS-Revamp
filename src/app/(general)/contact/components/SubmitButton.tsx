import Icon from "@/components/common/icon";
import { Text } from "@/components/common/layout";
import { Button } from "@/components/ui/button";

export default function SubmitButton() {
  return (
    <div>
      <Button
        type="submit"
        className="group flex h-12 items-center gap-2 rounded-full bg-blue-600 px-8 transition-colors hover:bg-blue-700"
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
