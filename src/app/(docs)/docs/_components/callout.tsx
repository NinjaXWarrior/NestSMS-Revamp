import type { ReactNode } from "react";
import Icon from "@/components/common/icon";

interface CalloutProps {
  title?: string;
  children: ReactNode;
  type?: "info" | "warning" | "error" | "success";
}

const calloutStyles = {
  info: "border-blue-200 bg-blue-50  dark:border-primary dark:bg-blue-950/0",
  warning: "border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-950/30",
  error: "border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950/30",
  success: "border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950/30",
};

const iconStyles = {
  info: "text-primary dark:text-blue-100!",
  warning: "text-yellow-600 dark:text-yellow-400",
  error: "text-red-600 dark:text-red-400",
  success: "text-green-600 dark:text-green-400",
};

export function Callout({ title, children, type = "info" }: CalloutProps) {
  return (
    <aside className={`bg-background my-6 flex gap-3 rounded-[4px] p-4 ${calloutStyles[type]}`}>
      <div className="flex-1 text-sm leading-relaxed text-gray-900 dark:text-gray-100">
        {title && (
          <strong className="mb-1.5 inline-flex gap-2 font-semibold">
            {""}
            <div className={`shrink-0 ${iconStyles[type]}`}>
              <CalloutIcon type={type} />
            </div>
            {""}
            {title}
          </strong>
        )}
        <div className="[&_p]:my-0 [&_ul]:my-2">{children}</div>
      </div>
    </aside>
  );
}

function CalloutIcon({ type }: { type: string }) {
  const className = "h-5 w-5";

  if (type === "warning") {
    return <Icon name="lucide:info" className={className} />;
  }

  if (type === "error") {
    return <Icon name="lucide:alert-triangle" className={className} />;
  }

  if (type === "success") {
    return <Icon name="lucide:circle-check" className={className} />;
  }

  // Default info icon
  return <Icon name="lucide:info" className={className} />;
}
