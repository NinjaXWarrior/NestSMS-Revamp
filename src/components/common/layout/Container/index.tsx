import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Base class "container" always applies.
// Variants below add extra classes on top depending on props passed in.
const containerVariants = cva("container", {
  variants: {
    // Controls horizontal spacing
    padding: {
      none: "",
      sm: "px-4",
      default: "px-4 sm:px-6 lg:px-8",
      lg: "px-6 sm:px-8 lg:px-12",
    },
    center: {
      true: "mx-auto",
      false: "",
    },
    // Removes max-width cap for full-width sections (banners, heroes, etc.)
    fluid: {
      true: "max-w-none",
      false: "",
      mobile: "max-sm:max-w-none max-sm:px-0",
    },
  },
  // Used when the prop isn't passed at all
  defaultVariants: {
    padding: "default",
    center: true,
    fluid: false,
  },
});

export interface ContainerProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof containerVariants> {
  // auto-generates "padding" & "fluid" prop types from the variants above
  as?: "div" | "section" | "main" | "article" | "header" | "footer"; // lets you change the rendered tag
  ref?: React.Ref<HTMLDivElement>; // allows passing a ref to the container
}

export default function Container({
  className,
  padding,
  fluid,
  ref,
  as: Component = "div",
  ...props
}: ContainerProps) {
  return (
    <Component
      ref={ref}
      className={cn(containerVariants({ padding, fluid }), className)} // cn merges classes and resolves conflicts
      {...props}
    />
  );
}

export { containerVariants };
