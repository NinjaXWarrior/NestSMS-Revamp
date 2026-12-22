import Image from "next/image";
import { cn } from "@/lib/utils";
import { CHRISTMAS_ENABLED } from "./config";

// Transparent cut-outs in public/images/christmas, with their pixel sizes.
const ART = {
  // Pricing-section scene: cut-outs cropped so each one's base is the image's bottom edge.
  "pricing-santa": ["/images/christmas/pricing-santa.webp", 529, 720],
  "pricing-tree": ["/images/christmas/pricing-tree.webp", 314, 420],
  "pricing-tree-tall": ["/images/christmas/pricing-tree-tall.webp", 229, 440],
  "pricing-gifts": ["/images/christmas/pricing-gifts.webp", 600, 450],
  "pricing-snowglobe": ["/images/christmas/pricing-snowglobe.webp", 220, 300],
} as const;

/** A decorative Christmas cut-out; renders nothing when the Christmas theme is off.
 *  Position and size it with className (it's usually absolute inside a relative section). */
export default function XmasDecor({
  art,
  className,
  sizes = "240px",
}: {
  art: keyof typeof ART;
  className?: string;
  sizes?: string;
}) {
  if (!CHRISTMAS_ENABLED) return null;
  const [src, width, height] = ART[art];
  return (
    <Image
      src={src}
      alt=""
      aria-hidden="true"
      width={width}
      height={height}
      sizes={sizes}
      className={cn("pointer-events-none h-auto select-none", className)}
    />
  );
}
