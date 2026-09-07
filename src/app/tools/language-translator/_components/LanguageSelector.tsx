"use client";

import Icon from "@/components/common/icon";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LANGUAGES } from "./constants";

interface LanguageSelectorProps {
  sourceLang: string;
  targetLang: string;
  onSourceChange: (lang: string) => void;
  onTargetChange: (lang: string) => void;
  onSwap: () => void;
}

export function LanguageSelector({
  sourceLang,
  targetLang,
  onSourceChange,
  onTargetChange,
  onSwap,
}: LanguageSelectorProps) {
  return (
    <div className="flex items-center gap-1 sm:gap-2">
      {/* Source Language Dropdown */}
      <Select value={sourceLang} onValueChange={(value) => value && onSourceChange(value)}>
        <SelectTrigger className="h-9 w-fit border-none text-sm font-medium" size="sm">
          <SelectValue placeholder="Select language" />
        </SelectTrigger>
        <SelectContent className={"capitalize!"}>
          {LANGUAGES.map((lang) => (
            <SelectItem key={lang.code} value={lang.code} className={"capitalize!"}>
              {lang.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <button
        type="button"
        onClick={onSwap}
        className="rounded p-1.5 transition-colors hover:bg-slate-100 focus:outline-none"
        aria-label="Swap languages"
      >
        <Icon name="lucide:arrow-right-left" className="h-4 w-4 text-slate-500" />
      </button>

      {/* Target Language Dropdown */}
      <Select value={targetLang} onValueChange={(value) => value && onTargetChange(value)}>
        <SelectTrigger className="h-9 border-none text-sm font-medium" size="sm">
          <SelectValue placeholder="Select language" />
        </SelectTrigger>
        <SelectContent align="end">
          {LANGUAGES.filter((lang) => lang.code !== sourceLang).map((lang) => (
            <SelectItem key={lang.code} value={lang.code}>
              {lang.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
