import * as React from "react";
import Icon from "@/components/common/icon";
import { cn, TEXTAREA_SCROLL_CLASSES } from "@/lib/utils";

interface UnderlineInputProps extends React.InputHTMLAttributes<
  HTMLInputElement | HTMLTextAreaElement
> {
  as?: "input" | "textarea";
  rightIcon?: string;
  error?: string;
  /** React 19 passes ref as a plain prop, so no forwardRef wrapper is needed. */
  ref?: React.Ref<HTMLInputElement & HTMLTextAreaElement>;
}

export default function UnderlineInput({
  as: Component = "input",
  className,
  rightIcon,
  error,
  id,
  ...props
}: UnderlineInputProps) {
  const fieldId = id ?? props.name;
  const errorId = error ? `${fieldId}-error` : undefined;

  return (
    <div className="relative w-full">
      <Component
        id={fieldId}
        aria-invalid={error ? true : undefined}
        aria-describedby={errorId}
        className={cn(
          "w-full border-b bg-transparent py-3 text-slate-900 transition-colors placeholder:text-slate-800 focus:ring-0 focus:outline-none",
          error
            ? "border-red-500 focus:border-red-600"
            : "border-slate-400 focus:border-blue-600",
          Component === "textarea"
            ? `h-24 touch-pan-y resize-none ${TEXTAREA_SCROLL_CLASSES}`
            : "h-12",
          className
        )}
        {...props}
      />
      {rightIcon && (
        <div className="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2">
          <Icon name={rightIcon} className="h-4 w-4 text-slate-500" />
        </div>
      )}
      {error && (
        <p id={errorId} role="alert" className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
