import { Search } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  resultsCount?: number; // undefined = don't show empty state
}

export default function SearchBar({
  value,
  onChange,
  placeholder = "Search for articles...",
  className = "",
  resultsCount,
}: SearchBarProps) {
  const showEmpty = value.trim() !== "" && resultsCount === 0;

  return (
    <div className={className}>
      <div className="relative w-full">
        <Search className="absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-slate-600" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="text-md w-full rounded-sm bg-white px-4 py-3 pl-12 shadow-sm ring-blue-100 outline-none placeholder:text-slate-700 focus:border-blue-100 focus:ring-1 sm:px-10 sm:py-4 lg:px-16"
        />
      </div>

      {showEmpty && (
        <p className="mt-2 px-1 text-sm text-slate-900">No results for &ldquo;{value}&rdquo;</p>
      )}
    </div>
  );
}
