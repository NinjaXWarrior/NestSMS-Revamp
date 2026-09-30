"use client";

import { useState } from "react";
import { shortenUrl } from "@/services/url-shortener-service";
import { generateRandomAlias } from "../_lib/url-utils";
import shortenerData from "../url-shortener.json";
import ExpandedOptions from "./form/ExpandedOptions";
import LegalFooter from "./form/LegalFooter";
import UrlInput from "./form/UrlInput";

interface UrlShortenerFormProps {
  onUrlShortened: (url: string) => void;
}

export default function UrlShortenerForm({ onUrlShortened }: UrlShortenerFormProps) {
  const [mainUrl, setMainUrl] = useState("");
  const [destinationUrl, setDestinationUrl] = useState(shortenerData.form.destinationPlaceholder);
  const [domain, setDomain] = useState(shortenerData.form.domainOptions[0]);
  const [alias, setAlias] = useState("");

  const handleShuffleAlias = () => {
    // Generate random string for alias shuffle
    const randomAlias = generateRandomAlias();
    setDestinationUrl(`${domain}/${randomAlias}`);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const shortenedUrl = await shortenUrl(mainUrl, alias || undefined);
      onUrlShortened(shortenedUrl);
    } catch (error) {
      window.alert(error instanceof Error ? error.message : "Unable to shorten this URL");
    }
  };

  return (
    <div className="w-full max-w-4xl">
      <form onSubmit={handleSubmit} className="flex flex-col gap-1">
        {/* Main Input Bar */}
        <UrlInput value={mainUrl} onChange={setMainUrl} onSubmit={handleSubmit} />

        {/* Expanded Options Card */}
        <ExpandedOptions
          destinationUrl={destinationUrl}
          domain={domain}
          alias={alias}
          onDestinationChange={setDestinationUrl}
          onDomainChange={setDomain}
          onAliasChange={setAlias}
          onShuffleAlias={handleShuffleAlias}
        />

        {/* Legal Footer */}
        <LegalFooter />
      </form>
    </div>
  );
}
