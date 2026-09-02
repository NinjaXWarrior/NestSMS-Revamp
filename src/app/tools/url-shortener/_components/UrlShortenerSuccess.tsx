"use client";

import * as React from "react";
import { useState } from "react";
import Icon from "@/components/common/icon";
import { Container, Text } from "@/components/common/layout";
import { cn } from "@/lib/utils";

interface UrlShortenerSuccessProps {
  shortenedUrl: string;
  onCreateAnother: () => void;
}

// Inline content as requested
const SUCCESS_CONTENT = {
  title: "Here's your shortened and trackable link!",
  emailFeature: {
    title: "Email me when it's clicked",
    subtitle: "We'll tell you the moment it lands.",
  },
  upsell: {
    title: "Ready to create more links?",
    subtitle: "Get started for free and unlock your link management journey!",
    buttonText: "Shorten another link",
  },
};

export default function UrlShortenerSuccess({
  shortenedUrl,
  onCreateAnother,
}: UrlShortenerSuccessProps) {
  const [isEmailEnabled, setIsEmailEnabled] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(shortenedUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative w-full bg-gradient-to-b from-[#dceeff] to-[#eef5fc] py-16 md:py-24">
      <Container className="flex justify-center">
        <div className="flex w-full max-w-4xl flex-col gap-6">
          {/* Main Success Card */}
          <div className="flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100 sm:p-8">
            {/* Link Box */}
            <div className="flex flex-col overflow-hidden rounded-xl border border-slate-200 sm:flex-row">
              <div className="flex w-full shrink-0 items-center justify-center bg-[#84c5ff] py-6 sm:w-24 sm:py-0">
                <Icon name="lucide:link" className="h-8 w-8 text-slate-900" strokeWidth="2.5" />
              </div>
              <div className="flex flex-1 flex-col justify-center gap-3 p-5 sm:p-6">
                <Text variant="paragraphMedium" weight="semibold" className="text-slate-800">
                  {SUCCESS_CONTENT.title}
                </Text>
                <div className="flex items-center gap-4">
                  <Text
                    as="p"
                    variant="heading3"
                    weight="bold"
                    className="tracking-tight text-slate-900"
                  >
                    {shortenedUrl}
                  </Text>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={handleCopy}
                      className="rounded-md p-1.5 text-slate-700 transition-colors hover:bg-slate-100 hover:text-blue-600 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      aria-label="Copy link"
                      title="Copy link"
                    >
                      <Icon
                        name={copied ? "lucide:check" : "lucide:copy"}
                        className={cn("h-5 w-5", copied && "text-green-600")}
                      />
                    </button>
                    <button
                      className="rounded-md p-1.5 text-slate-700 transition-colors hover:bg-slate-100 hover:text-blue-600 focus:ring-2 focus:ring-blue-500 focus:outline-none"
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
            <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-200 p-5 sm:flex-row sm:items-center sm:px-6">
              <div className="flex items-center gap-4">
                <Icon name="lucide:bell" className="h-5 w-5 text-blue-600" />
                <div className="flex flex-col gap-0.5">
                  <Text variant="paragraphMedium" weight="semibold" className="text-slate-900">
                    {SUCCESS_CONTENT.emailFeature.title}
                  </Text>
                  <Text variant="paragraphSmall" className="text-slate-500">
                    {SUCCESS_CONTENT.emailFeature.subtitle}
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
          </div>

          {/* Upsell / Reset Card */}
          <div className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100 sm:flex-row">
            <div className="flex w-full shrink-0 items-center justify-center bg-[#84c5ff] py-6 sm:w-24 sm:py-0">
              <Icon
                name="lucide:mouse-pointer-click"
                className="h-8 w-8 text-slate-900"
                strokeWidth="2.5"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between gap-6 p-5 sm:flex-row sm:items-center sm:p-6 sm:pl-8">
              <div className="flex flex-col gap-1.5">
                <Text variant="paragraphLarge" weight="bold" className="text-slate-900">
                  {SUCCESS_CONTENT.upsell.title}
                </Text>
                <Text variant="paragraphSmall" className="text-slate-600">
                  {SUCCESS_CONTENT.upsell.subtitle}
                </Text>
              </div>
              <button
                type="button"
                onClick={onCreateAnother}
                className="shrink-0 rounded-lg bg-black px-6 py-3.5 transition-transform hover:scale-[1.02] focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:outline-none"
              >
                <Text variant="labelMedium" weight="semibold" className="text-white">
                  {SUCCESS_CONTENT.upsell.buttonText}
                </Text>
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
