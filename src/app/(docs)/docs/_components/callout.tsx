import type { ReactNode } from "react";

interface CalloutProps {
  title?: string;
  children: ReactNode;
  type?: "info" | "warning" | "error" | "success";
}

const calloutStyles = {
  info: "border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950/30",
  warning:
    "border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-950/30",
  error: "border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950/30",
  success:
    "border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950/30",
};

const iconStyles = {
  info: "text-blue-600 dark:text-blue-400",
  warning: "text-yellow-600 dark:text-yellow-400",
  error: "text-red-600 dark:text-red-400",
  success: "text-green-600 dark:text-green-400",
};

export function Callout({ title, children, type = "info" }: CalloutProps) {
  return (
    <aside
      className={`bg-background my-6 flex gap-3 rounded-lg border p-4 ${calloutStyles[type]}`}
    >
      <div className={`flex-shrink-0 ${iconStyles[type]}`}>
        <CalloutIcon type={type} />
      </div>

      <div className="flex-1 text-sm leading-relaxed text-gray-900 dark:text-gray-100">
        {title && (
          <strong className="mb-1.5 block font-semibold">{title}</strong>
        )}
        <div className="[&_p]:my-0 [&_ul]:my-2 [&_ul]:pl-5">{children}</div>
      </div>
    </aside>
  );
}

function CalloutIcon({ type }: { type: string }) {
  const className = "h-5 w-5";

  if (type === "warning") {
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
        <path d="M12 9v4" />
        <path d="M12 17h.01" />
      </svg>
    );
  }

  if (type === "error") {
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="m15 9-6 6" />
        <path d="m9 9 6 6" />
      </svg>
    );
  }

  if (type === "success") {
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    );
  }

  // Default info icon
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 32 32"
    >
      <path
        fill="currentColor"
        d="M16 13a1 1 0 0 1 1 1v9a1 1 0 1 1-2 0v-9a1 1 0 0 1 1-1m0-2a1.5 1.5 0 1 0 0-3a1.5 1.5 0 0 0 0 3M2 16C2 8.268 8.268 2 16 2s14 6.268 14 14s-6.268 14-14 14S2 23.732 2 16M16 4C9.373 4 4 9.373 4 16s5.373 12 12 12s12-5.373 12-12S22.627 4 16 4"
      ></path>
    </svg>
  );
}
