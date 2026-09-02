"use client";

import * as React from "react";
import { useState } from "react";
import Link from "next/link";
import Icon from "@/components/common/icon";
import { Container, Text } from "@/components/common/layout";
import UrlShortenerSuccess from "./_components/UrlShortenerSuccess";
import shortenerData from "./url-shortener.json";

export default function UrlShortenerSection() {
  const [mainUrl, setMainUrl] = useState("");
  const [destinationUrl, setDestinationUrl] = useState(shortenerData.form.destinationPlaceholder);
  const [domain, setDomain] = useState(shortenerData.form.domainOptions[0]);
  const [alias, setAlias] = useState("");
  const [shortenedUrl, setShortenedUrl] = useState<string | null>(null);

  const handleShuffleAlias = () => {
    // Basic random string generator for alias shuffle simulation
    const randomString = Math.random().toString(36).substring(2, 8);
    setDestinationUrl(`nsms.co/${randomString}`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle URL submission logic
    console.log({ mainUrl, destinationUrl, domain, alias });

    // Simulate URL generation success
    const generatedUrl = alias ? `${domain}/${alias}` : destinationUrl;
    setShortenedUrl(generatedUrl);
  };

  const handleCreateAnother = () => {
    setShortenedUrl(null);
    setMainUrl("");
    setAlias("");
    setDestinationUrl(shortenerData.form.destinationPlaceholder);
  };

  return (
    <section className="relative overflow-hidden bg-linear-to-b from-[#dceeff] to-white py-20 md:py-32">
      {/* Decorative subtle clouds background (Optional: hook up a real image if needed) */}
      <div className="pointer-events-none absolute inset-0 bg-[url('/images/shared/clouds-bg.png')] bg-cover bg-top opacity-40 mix-blend-overlay" />

      <Container className="relative z-10 flex flex-col items-center">
        {/* Header */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <Text
            as="h1"
            variant="heading1"
            weight="bold"
            className="mb-4 tracking-tight text-slate-900"
          >
            {shortenerData.header.title}
          </Text>
          <Text
            variant="paragraphLarge"
            className="mx-auto max-w-2xl leading-relaxed text-slate-800"
          >
            {shortenerData.header.description}
          </Text>
        </div>

        {/* Shortener Tool Wrapper show when url not shortened */}
        <div className="w-full max-w-4xl">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Main Input Bar */}
            <div className="flex w-full flex-col items-center gap-3 rounded-2xl bg-white p-3 shadow-lg ring-1 ring-black/5 sm:flex-row">
              <input
                type="url"
                value={mainUrl}
                onChange={(e) => setMainUrl(e.target.value)}
                placeholder={shortenerData.form.mainPlaceholder}
                className="w-full flex-1 bg-transparent px-4 py-3 text-slate-800 placeholder:text-slate-400 focus:outline-none sm:text-lg"
                required
              />
              <button
                type="submit"
                className="group flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#1ba1f5] px-8 py-4 transition-all hover:bg-[#1588d4] focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none sm:w-auto"
              >
                <Text variant="labelMedium" weight="semibold" className="text-white">
                  {shortenerData.form.buttonText}
                </Text>
                <Icon
                  name="lucide:chevron-right"
                  className="h-4 w-4 text-white transition-transform group-hover:translate-x-1"
                />
              </button>
            </div>

            {/* Expanded Options Card */}
            <div className="mt-2 flex w-full flex-col gap-8 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100 sm:p-10">
              <Text as="h3" variant="heading4" weight="semibold" className="text-slate-900">
                {shortenerData.form.cardTitle}
              </Text>

              {/* Destination URL */}
              <div className="flex flex-col gap-2">
                <Text variant="labelMedium" className="text-slate-500">
                  {shortenerData.form.destinationLabel}
                </Text>
                <div className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
                  <input
                    type="text"
                    value={destinationUrl}
                    onChange={(e) => setDestinationUrl(e.target.value)}
                    className="w-full flex-1 bg-transparent px-4 py-3.5 text-slate-800 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleShuffleAlias}
                    className="flex shrink-0 items-center justify-center px-4 text-slate-400 transition-colors hover:text-slate-700"
                    aria-label="Randomize destination alias"
                  >
                    <Icon name="lucide:shuffle" className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Domain and Alias Row */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {/* Domain Selection */}
                <div className="flex flex-col gap-2">
                  <Text variant="labelMedium" className="text-slate-500">
                    {shortenerData.form.domainLabel}
                  </Text>
                  <div className="relative">
                    <select
                      value={domain}
                      onChange={(e) => setDomain(e.target.value)}
                      className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                    >
                      {shortenerData.form.domainOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4">
                      <Icon name="lucide:chevron-down" className="h-4 w-4 text-slate-400" />
                    </div>
                  </div>
                </div>

                {/* Alias Input */}
                <div className="flex flex-col gap-2">
                  <Text variant="labelMedium" className="text-slate-500">
                    {shortenerData.form.aliasLabel}
                  </Text>
                  <input
                    type="text"
                    value={alias}
                    onChange={(e) => setAlias(e.target.value)}
                    placeholder={shortenerData.form.aliasPlaceholder}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Legal Footer */}
            <div className="mt-4 text-center">
              <Text variant="labelSmall" className="text-slate-500">
                {shortenerData.form.termsText}
                {shortenerData.form.legalLinks.map((link, idx) => (
                  <React.Fragment key={link.label}>
                    <Link
                      href={link.href}
                      className="font-semibold text-slate-700 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-slate-900 hover:decoration-slate-500"
                    >
                      {link.label}
                    </Link>
                    {idx < shortenerData.form.legalLinks.length - 2 && ", "}
                    {idx === shortenerData.form.legalLinks.length - 2 && " and "}
                  </React.Fragment>
                ))}
              </Text>
            </div>
          </form>
        </div>
        {/* show when url  shortened */}
        <UrlShortenerSuccess
          shortenedUrl={shortenedUrl || ""}
          onCreateAnother={handleCreateAnother}
        />
      </Container>
    </section>
  );
}
