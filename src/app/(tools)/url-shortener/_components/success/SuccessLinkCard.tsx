"use client";

import { useState } from "react";
import Icon from "@/components/common/icon";
import { Text } from "@/components/common/layout";
import { cn } from "@/lib/utils";
import EmailNotificationToggle from "./EmailNotificationToggle";

interface SuccessLinkCardProps {
  shortenedUrl: string;
}

const SUCCESS_CONTENT = {
  title: "Here's your shortened and trackable link!",
};

export default function SuccessLinkCard({ shortenedUrl }: SuccessLinkCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(shortenedUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    const shareUrl = new URL(shortenedUrl, window.location.origin).toString();

    if (!navigator.share) {
      await handleCopy();
      return;
    }

    try {
      await navigator.share({
        title: "Shortened URL",
        text: "Open this link:",
        url: shareUrl,
      });
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        console.error("Share failed:", error);
      }
    }
  };

  return (
    <div className="flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100 sm:p-8">
      {/* Link Box */}
      <div className="flex flex-col overflow-hidden rounded-xl border border-slate-200 sm:flex-row">
        <div className="flex w-full shrink-0 items-center justify-center bg-[#84c5ff] py-6 sm:w-24 sm:py-0">
          <Icon name="lucide:link" className="h-8 w-8 text-slate-900" />
        </div>
        <div className="flex flex-1 flex-col justify-center gap-3 p-5 sm:p-6">
          <Text variant="paragraphMedium" weight="semibold" className="text-slate-800">
            {SUCCESS_CONTENT.title}
          </Text>
          <div className="flex items-center gap-4">
            <Text as="p" variant="heading3" weight="bold" className="tracking-tight text-slate-900">
              {shortenedUrl}
            </Text>
            <div className="flex items-center gap-1">
              <button
                onClick={handleCopy}
                className="hover:text-primary rounded-md p-1.5 text-slate-700 transition-colors hover:bg-slate-100 focus:outline-none"
                aria-label="Copy link"
                title="Copy link"
              >
                <Icon
                  name={copied ? "lucide:check" : "lucide:copy"}
                  className={cn("h-5 w-5", copied && "text-green-600")}
                />
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="hover:text-primary rounded-md p-1.5 text-slate-700 transition-colors hover:bg-slate-100 focus:outline-none"
                aria-label="Share link"
                title="Share link"
              >
                <Icon name="lucide:share-2" className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Email Notification Toggle Box */}
      <EmailNotificationToggle />
    </div>
  );
}
