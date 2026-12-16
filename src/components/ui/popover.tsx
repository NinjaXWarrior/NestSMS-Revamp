"use client";

import * as React from "react";
import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import { cn } from "@/lib/utils";

function Popover({ ...props }: PopoverPrimitive.Root.Props) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />;
}

function PopoverTrigger({ ...props }: PopoverPrimitive.Trigger.Props) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />;
}

function PopoverContent({
  className,
  align = "center",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 4,
  positionerClassName,
  ...props
}: PopoverPrimitive.Popup.Props &
  Pick<PopoverPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset"> & {
    /** Stacking for the portaled positioner, e.g. to sit above the z-[110] navbar. */
    positionerClassName?: string;
  }) {
  // Check if className contains any width class
  const hasCustomWidth =
    className && typeof className === "string" && /\b(w-|min-w-|max-w-)/.test(className);

  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        // Above the fixed site header (z-110).
        className={cn("isolate z-[120]", positionerClassName)}
      >
        <PopoverPrimitive.Popup
          data-slot="popover-content"
          className={cn(
            "bg-popover text-popover-foreground z-50 flex origin-(--transform-origin) flex-col gap-2.5 rounded-lg p-2.5 text-sm shadow-md outline-hidden transition-[opacity,transform,scale,translate] duration-200 ease-in-out will-change-[opacity,transform] data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 data-[side=bottom]:data-ending-style:-translate-y-1.5 data-[side=bottom]:data-starting-style:-translate-y-1.5 data-[side=left]:data-ending-style:translate-x-1.5 data-[side=left]:data-starting-style:translate-x-1.5 data-[side=right]:data-ending-style:-translate-x-1.5 data-[side=right]:data-starting-style:-translate-x-1.5 data-[side=top]:data-ending-style:translate-y-1.5 data-[side=top]:data-starting-style:translate-y-1.5",
            !hasCustomWidth && "w-(--anchor-width)",
            className,
          )}
          {...props}
        />
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  );
}

function PopoverHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="popover-header"
      className={cn("flex flex-col gap-0.5 text-sm", className)}
      {...props}
    />
  );
}

function PopoverTitle({ className, ...props }: PopoverPrimitive.Title.Props) {
  return (
    <PopoverPrimitive.Title
      data-slot="popover-title"
      className={cn("font-medium", className)}
      {...props}
    />
  );
}

function PopoverDescription({ className, ...props }: PopoverPrimitive.Description.Props) {
  return (
    <PopoverPrimitive.Description
      data-slot="popover-description"
      className={cn("text-muted-foreground", className)}
      {...props}
    />
  );
}

export { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger };
