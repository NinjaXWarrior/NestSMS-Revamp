import * as React from "react";
import Icon from "@/components/common/icon";
import { cn } from "@/lib/utils";

interface UnderlineInputProps extends React.InputHTMLAttributes<
  HTMLInputElement | HTMLTextAreaElement
> {
  as?: "input" | "textarea";
  rightIcon?: string;
}

export default function UnderlineInput({
  as: Component = "input",
  className,
  rightIcon,
  ...props
}: UnderlineInputProps) {
  return (
    <div className="relative w-full">
      <Component
        className={cn(
          "w-full border-b border-slate-400 bg-transparent py-3 text-slate-900 transition-colors placeholder:text-slate-800 focus:border-blue-600 focus:ring-0 focus:outline-none",
          Component === "textarea" ? "h-24 resize-none" : "h-12",
          className,
        )}
        {...props}
      />
      {rightIcon && (
        <div className="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2">
          <Icon name={rightIcon} className="h-4 w-4 text-slate-500" />
        </div>
      )}
    </div>
  );
}
