import type { VariantProps } from "class-variance-authority";

import Icon from "@/components/common/icon";
import { Button, type buttonVariants } from "@/components/ui/button";

interface IconButtonProps extends Pick<
  VariantProps<typeof buttonVariants>,
  "variant"
> {
  name: string; // iconify id, e.g. "lucide:search"
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
}

export default function IconButton({
  name,
  className,
  onClick,
  href,
  target,
  variant = "ghost",
}: IconButtonProps) {
  return (
    <Button
      href={href}
      target={target}
      onClick={onClick}
      variant={variant}
      size="icon-lg"
      className={className}
    >
      <Icon name={name} />
    </Button>
  );
}
