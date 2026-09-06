import Icon from "@/components/common/icon";
import { Button } from "../ui/button";

interface CarouselNavButtonsProps {
  onPrev: () => void;
  onNext: () => void;
  /** Tailwind size class for the button container, e.g. "size-10" or "size-12" */
  buttonSize?: string;
  className?: string;
}

export function CarouselNavButtons({
  onPrev,
  onNext,
  buttonSize = "size-12",
  className = "",
}: CarouselNavButtonsProps) {
  return (
    <div className={`flex gap-4 ${className}`}>
      <Button
        onClick={onPrev}
        aria-label="Previous testimonial"
        className={`${buttonSize} rounded-full`}
        variant={"outline"}
      >
        <Icon name="lucide:chevron-left" className="size-6 text-gray-600" />
      </Button>
      <Button
        onClick={onNext}
        aria-label="Next testimonial"
        className={`${buttonSize} rounded-full`}
        variant={"outline"}
      >
        <Icon name="lucide:chevron-right" className="size-6 text-gray-600" />
      </Button>
    </div>
  );
}
