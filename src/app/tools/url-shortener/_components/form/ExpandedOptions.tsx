"use client";

import Icon from "@/components/common/icon";
import { Text } from "@/components/common/layout";
import shortenerData from "../../url-shortener.json";

interface ExpandedOptionsProps {
  destinationUrl: string;
  domain: string;
  alias: string;
  onDestinationChange: (value: string) => void;
  onDomainChange: (value: string) => void;
  onAliasChange: (value: string) => void;
  onShuffleAlias: () => void;
}

export default function ExpandedOptions({
  destinationUrl,
  domain,
  alias,
  onDestinationChange,
  onDomainChange,
  onAliasChange,
  onShuffleAlias,
}: ExpandedOptionsProps) {
  return (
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
            onChange={(e) => onDestinationChange(e.target.value)}
            className="w-full flex-1 bg-transparent px-4 py-3.5 text-slate-800 focus:outline-none"
          />
          <button
            type="button"
            onClick={onShuffleAlias}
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
              onChange={(e) => onDomainChange(e.target.value)}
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
            onChange={(e) => onAliasChange(e.target.value)}
            placeholder={shortenerData.form.aliasPlaceholder}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
