"use client";

import { useState } from "react";
import Icon from "@/components/common/icon";
import { Text } from "@/components/common/layout";
import { cn } from "@/lib/utils";

const EMAIL_FEATURE = {
  title: "Email me when it's clicked",
  subtitle: "We'll tell you the moment it lands.",
};

export default function EmailNotificationToggle() {
  const [isEmailEnabled, setIsEmailEnabled] = useState(false);

  return (
    <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-200 p-5 sm:flex-row sm:items-center sm:px-6">
      <div className="flex items-center gap-4">
        <Icon name="lucide:bell" className="h-5 w-5 text-blue-600" />
        <div className="flex flex-col gap-0.5">
          <Text variant="paragraphMedium" weight="semibold" className="text-slate-900">
            {EMAIL_FEATURE.title}
          </Text>
          <Text variant="paragraphSmall" className="text-slate-500">
            {EMAIL_FEATURE.subtitle}
          </Text>
        </div>
      </div>

      {/* Toggle Switch */}
      <button
        type="button"
        role="switch"
        aria-checked={isEmailEnabled}
        onClick={() => setIsEmailEnabled(!isEmailEnabled)}
        className={cn(
          "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none",
          isEmailEnabled ? "bg-blue-600" : "bg-slate-200",
        )}
      >
        <span
          className={cn(
            "inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform",
            isEmailEnabled ? "translate-x-5" : "translate-x-1",
          )}
        />
      </button>
    </div>
  );
}
