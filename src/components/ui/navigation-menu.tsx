"use client";

import { useEffect, useState } from "react";
import { NavigationMenu as NavigationMenuPrimitive } from "@base-ui/react/navigation-menu";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
import Icon from "../common/icon";
import { useLenis } from "../providers/smooth-scroll";

function NavigationMenu({
  align = "start",
  className,
  children,
  onOpenChange,
  ...props
}: NavigationMenuPrimitive.Root.Props &
  Pick<NavigationMenuPrimitive.Positioner.Props, "align"> & {
    onOpenChange?: (open: boolean) => void;
  }) {
  const [isOpen, setIsOpen] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    if (isOpen) {
      lenis?.stop();
      document.body.style.overflow = "hidden"; // still useful as a fallback for non-Lenis scroll areas
    } else {
      lenis?.start();
      document.body.style.overflow = "";
    }
  }, [isOpen, lenis]);

  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      onValueChange={value => {
        const open = value !== null;
        setIsOpen(open);
        onOpenChange?.(open);
      }}
      className={cn(
        "group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
        className
      )}
      {...props}
    >
      {children}
      <NavigationMenuPositioner align={align} />
    </NavigationMenuPrimitive.Root>
  );
}

function NavigationMenuList({
  className,
  ...props
}: React.ComponentPropsWithRef<typeof NavigationMenuPrimitive.List>) {
  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      className={cn(
        "group flex flex-1 list-none items-center justify-center gap-0",
        className
      )}
      {...props}
    />
  );
}

function NavigationMenuItem({
  className,
  ...props
}: React.ComponentPropsWithRef<typeof NavigationMenuPrimitive.Item>) {
  return (
    <NavigationMenuPrimitive.Item
      data-slot="navigation-menu-item"
      className={cn("relative", className)}
      {...props}
    />
  );
}

const navigationMenuTriggerStyle = cva(
  "group/navigation-menu-trigger hover:bg-muted focus:bg-muted focus-visible:ring-ring/30 data-popup-open:bg-muted/50 data-popup-open:hover:bg-muted data-open:bg-muted/50 data-open:hover:bg-muted data-open:focus:bg-muted inline-flex h-9 w-max items-center justify-center gap-1 rounded-sm px-2.5 py-1.5 text-base font-normal transition-all outline-none focus-visible:ring-2 focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 xl:px-5"
);

function NavigationMenuTrigger({
  className,
  children,
  ...props
}: NavigationMenuPrimitive.Trigger.Props) {
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      className={cn(navigationMenuTriggerStyle(), "group", className)}
      {...props}
    >
      {children}{" "}
      <Icon
        name="lucide:chevron-down"
        strokeWidth={3}
        className="relative size-4 transition-transform duration-300 ease-in-out group-data-open/navigation-menu-trigger:rotate-180 group-data-popup-open/navigation-menu-trigger:rotate-180"
        aria-hidden="true"
      />
    </NavigationMenuPrimitive.Trigger>
  );
}

function NavigationMenuContent({
  className,
  ...props
}: NavigationMenuPrimitive.Content.Props) {
  return (
    <NavigationMenuPrimitive.Content
      data-slot="navigation-menu-content"
      className={cn(
        "group-data-[viewport=false]/navigation-menu:bg-popover group-data-[viewport=false]/navigation-menu:text-popover-foreground group-data-[viewport=false]/navigation-menu:ring-foreground/10",
        "data-[motion^=from-]:animate-in data-[motion^=from-]:fade-in data-[motion^=from-]:duration-300 data-[motion^=from-]:ease-out",
        "data-[motion^=to-]:animate-out data-[motion^=to-]:fade-out data-[motion^=to-]:duration-200 data-[motion^=to-]:ease-in",
        "group-data-[viewport=false]/navigation-menu:data-open:animate-in group-data-[viewport=false]/navigation-menu:data-open:fade-in-0 group-data-[viewport=false]/navigation-menu:data-open:zoom-in-98 group-data-[viewport=false]/navigation-menu:data-open:duration-300",
        "group-data-[viewport=false]/navigation-menu:data-closed:animate-out group-data-[viewport=false]/navigation-menu:data-closed:fade-out-0 group-data-[viewport=false]/navigation-menu:data-closed:zoom-out-98 group-data-[viewport=false]/navigation-menu:data-closed:duration-200",
        "group-data-[viewport=false]/navigation-menu:rounded-sm group-data-[viewport=false]/navigation-menu:shadow-md group-data-[viewport=false]/navigation-menu:ring-1",
        "h-full w-full transform-gpu p-1.5 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform]",
        "data-ending-style:opacity-0 data-starting-style:opacity-0",
        "**:data-[slot=navigation-menu-link]:focus:ring-0 **:data-[slot=navigation-menu-link]:focus:outline-none",
        className
      )}
      {...props}
    />
  );
}

function NavigationMenuPositioner({
  className,
  side = "bottom",
  sideOffset = 8,
  align = "start",
  alignOffset = 0,
  ...props
}: NavigationMenuPrimitive.Positioner.Props) {
  return (
    <NavigationMenuPrimitive.Portal>
      <NavigationMenuPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        className={cn(
          // "peer" makes this element referenceable by the backdrop below
          "peer isolate z-50 h-(--positioner-height)",
          "!right-0 !left-0 container mx-auto max-w-7xl",
          "transition-[top,left,right,bottom] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] data-instant:transition-none data-[side=bottom]:before:top-[-10px] data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0",
          className
        )}
        {...props}
      >
        <NavigationMenuPrimitive.Popup
          className={cn(
            "data-[ending-style]:easing-[ease]",
            "!w-full transform-gpu will-change-[opacity,transform,height,width]",
            "bg-popover text-popover-foreground relative mt-4 h-(--popup-height) origin-(--transform-origin) rounded-sm",
            "transition-[opacity,transform,width,height,scale,translate] duration-[0.65s] ease-[cubic-bezier(0.22,1,0.36,1)]",
            "outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-200",
            "data-starting-style:scale-95 data-starting-style:opacity-0"
          )}
        >
          <NavigationMenuPrimitive.Viewport className="relative size-full overflow-hidden" />
        </NavigationMenuPrimitive.Popup>
      </NavigationMenuPrimitive.Positioner>

      {/* Backdrop — must come AFTER the peer in the DOM for peer-* to work.
          z-40 keeps it below the navbar (z-50) and the Positioner (z-50). */}
      <div
        aria-hidden="true"
        className={cn(
          "fixed inset-0 z-40 bg-[#00000070]",
          "pointer-events-none opacity-0",
          "transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          "peer-data-open:pointer-events-auto peer-data-open:opacity-100"
        )}
      />
    </NavigationMenuPrimitive.Portal>
  );
}

function NavigationMenuLink({
  className,
  ...props
}: NavigationMenuPrimitive.Link.Props) {
  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      className={cn(
        "hover:bg-muted focus:bg-muted focus-visible:ring-ring/30 data-[active=true]:bg-muted/50 data-[active=true]:hover:bg-muted data-[active=true]:focus:bg-muted flex items-center gap-1.5 rounded-sm p-2 text-xs/relaxed transition-all outline-none focus-visible:ring-2 focus-visible:outline-1 in-data-[slot=navigation-menu-content]:rounded-sm [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  );
}

function NavigationMenuIndicator({
  className,
  ...props
}: React.ComponentPropsWithRef<typeof NavigationMenuPrimitive.Icon>) {
  return (
    <NavigationMenuPrimitive.Icon
      data-slot="navigation-menu-indicator"
      className={cn(
        "data-[state=hidden]:animate-out data-[state=hidden]:fade-out data-[state=visible]:animate-in data-[state=visible]:fade-in top-full z-1 flex h-1.5 items-end justify-center overflow-hidden",
        className
      )}
      {...props}
    >
      <div className="bg-border relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm shadow-md" />
    </NavigationMenuPrimitive.Icon>
  );
}

export {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuPositioner,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
};
