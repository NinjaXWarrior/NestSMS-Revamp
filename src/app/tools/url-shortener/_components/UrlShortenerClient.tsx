"use client";

import { useState } from "react";
import UrlShortenerForm from "./UrlShortenerForm";
import UrlShortenerSuccess from "./UrlShortenerSuccess";

export default function UrlShortenerClient() {
  const [shortenedUrl, setShortenedUrl] = useState<string | null>(null);

  const handleCreateAnother = () => {
    setShortenedUrl(null);
  };

  const handleUrlShortened = (url: string) => {
    setShortenedUrl(url);
  };

  // Show success view if URL has been shortened
  if (shortenedUrl) {
    return (
      <UrlShortenerSuccess shortenedUrl={shortenedUrl} onCreateAnother={handleCreateAnother} />
    );
  }

  // Show form view if URL hasn't been shortened yet
  return <UrlShortenerForm onUrlShortened={handleUrlShortened} />;
}
