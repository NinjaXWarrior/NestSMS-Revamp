"use client";

import Icon from "@/components/common/icon";
import { Text } from "@/components/common/layout";
import shortenerData from "../../url-shortener.json";

interface UrlInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export default function UrlInput({ value, onChange, onSubmit }: UrlInputProps) {
  return (
    <div className="flex w-full flex-row items-center gap-3 rounded-lg bg-white p-1.5 ring-1 ring-black/5 lg:p-3">
      <input
        type="url"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={shortenerData.form.mainPlaceholder}
        className="w-full flex-1 bg-transparent px-4 py-3 text-slate-800 placeholder:text-slate-400 focus:outline-none sm:text-lg"
        required
      />
      <button
        type="submit"
        className="group flex w-fit shrink-0 items-center justify-center gap-2 rounded-md bg-[#1ba1f5] px-4 py-3.5 transition-all hover:bg-[#1588d4] focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none sm:w-auto sm:px-6 md:px-8 md:py-4"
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
  );
}
