import Image from "next/image";
import { FlexRow } from "@/components/common/layout";
import { ABOUT_PHOTOS } from "@/constants/about-us";
import { cn } from "@/lib/utils";

/**
 * Scattered photo collage. Each print sits on top of its right-hand neighbour
 * at rest; hovering one lifts it, straightens it, and pulls it in front of the
 * whole stack.
 *
 * ponytail: CSS `:hover` only — no state, no JS, no animation library. The
 * `z-index` jump is instant (it isn't an animatable property), the lift,
 * scale and straighten are what carry the motion, so it reads as one smooth
 * move. Touch devices get the static collage, which is the correct fallback.
 *
 * `items-start` matters: it lets each photo's `mt-*` scatter it vertically
 * instead of the row centring them all onto one line.
 */
export default function PhotoStack() {
  return (
    <FlexRow className="w-full items-start justify-center">
      {ABOUT_PHOTOS.map((photo) => (
        <div
          key={photo.src}
          style={{ position: "relative" }}
          className={cn(
            "relative shrink-0 overflow-hidden rounded-lg border-[6px] border-white",
            "shadow-[0_12px_32px_-10px_#0f172a66]",
            "transition-[transform,translate,scale,rotate,box-shadow] duration-500 ease-out",
            "hover:z-40 hover:-translate-y-2 hover:scale-[1.06] hover:rotate-0",
            "hover:shadow-[0_20px_44px_-10px_#0f172a80]",
            "motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100",
            photo.className,
          )}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            className="object-cover"
            sizes="(max-width: 728px) 38vw, 27vw"
          />
        </div>
      ))}
    </FlexRow>
  );
}
