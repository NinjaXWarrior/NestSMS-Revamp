"use client";

import SuccessLinkCard from "./success/SuccessLinkCard";
import UpsellCard from "./success/UpsellCard";

interface UrlShortenerSuccessProps {
  shortenedUrl: string;
  onCreateAnother: () => void;
}

export default function UrlShortenerSuccess({
  shortenedUrl,
  onCreateAnother,
}: UrlShortenerSuccessProps) {
  return (
    <div className="flex w-full max-w-4xl flex-col gap-6">
      {/* Main Success Card */}
      <SuccessLinkCard shortenedUrl={shortenedUrl} />

      {/* Upsell / Reset Card */}
      <UpsellCard onCreateAnother={onCreateAnother} />
    </div>
  );
}
