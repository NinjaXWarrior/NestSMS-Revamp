"use client";

import { memo, useCallback, useMemo, useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { COUNTRIES, formatPhone, getSearchText } from "./constants";
import Dropdown from "./Dropdown";

interface CountryType {
  code: string;
  flagKey: string;
  name: string;
  flagSrc: string;
}

function CountrySelector({
  selectedCountry,
  onCountryChange,
  phoneValue,
  onPhoneChange,
  error,
}: {
  selectedCountry: CountryType;
  onCountryChange: (country: CountryType) => void;
  phoneValue: string;
  onPhoneChange: (value: string) => void;
  error?: string;
}) {
  const [countryOpen, setCountryOpen] = useState(false);
  const [countryQuery, setCountryQuery] = useState("");

  const filteredCountries = useMemo(() => {
    return COUNTRIES.filter((c) =>
      getSearchText(c.name, c.code, c.flagKey).includes(countryQuery.toLowerCase()),
    );
  }, [countryQuery]);

  const handleCountrySelect = useCallback(
    (country: CountryType) => {
      setCountryOpen(false);
      setCountryQuery("");
      onCountryChange(country);
    },
    [onCountryChange],
  );

  const handleClose = useCallback(() => setCountryOpen(false), []);
  const handleToggle = useCallback(() => setCountryOpen((prev) => !prev), []);

  const prefix = selectedCountry.code + " ";
  const localValue = phoneValue.startsWith(prefix) ? phoneValue.slice(prefix.length) : phoneValue;

  return (
    <div>
      <label className="mb-1 block text-base font-bold text-gray-700">
        Phone Number <span className="text-red-500">*</span>
      </label>
      <div className="flex w-full rounded-md">
        <Dropdown
          open={countryOpen}
          onClose={handleClose}
          className="relative shrink-0"
          trigger={
            <button
              type="button"
              onClick={handleToggle}
              className="flex h-full min-h-9.5 w-25 shrink-0 items-center justify-between gap-1 rounded-l-md border border-r-0 border-gray-200 bg-gray-50/50 px-2.5 text-sm transition-colors hover:bg-gray-100"
            >
              <div className="flex items-center gap-2">
                <Image
                  src={selectedCountry.flagSrc}
                  alt={selectedCountry.name}
                  width={20}
                  height={8}
                  className="shrink-0 object-cover"
                />
                {selectedCountry.code}
              </div>
              <ChevronDown size={13} className="text-gray-500" />
            </button>
          }
          content={
            <div className="z-50 w-full max-w-100 rounded-md border border-gray-200! bg-white">
              <div className="flex items-center border-b border-gray-100 bg-gray-50/50 px-2.5">
                <input
                  type="text"
                  placeholder="Search..."
                  value={countryQuery}
                  onChange={(e) => setCountryQuery(e.target.value)}
                  className="w-full bg-transparent py-2.5 text-base outline-none placeholder:text-gray-400"
                />
              </div>
              <div className="max-h-48 overflow-y-auto p-1 text-base">
                {filteredCountries.length === 0 ? (
                  <div className="py-4 text-center text-gray-500">No country found.</div>
                ) : (
                  filteredCountries.map((country) => (
                    <div
                      key={country.flagKey}
                      onClick={() => handleCountrySelect(country)}
                      className={`flex cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 transition-colors ${
                        selectedCountry.flagKey === country.flagKey
                          ? "bg-blue-50 font-medium text-blue-900"
                          : "hover:bg-gray-100/60"
                      }`}
                    >
                      <Image src={country.flagSrc} alt={country.name} width={25} height={12} />
                      <span className="hidden truncate uppercase lg:block">{country.flagKey}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          }
        />
        <input
          type="tel"
          placeholder="Phone Number"
          value={localValue}
          onChange={(e) => onPhoneChange(formatPhone(e.target.value, selectedCountry))}
          className="min-w-0 flex-1 rounded-r-md border border-gray-200 px-3 py-2 text-base transition-colors outline-none placeholder:text-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        />
      </div>
      {error && <p className="mt-0.5 text-xs text-red-600">{error}</p>}
    </div>
  );
}

export default memo(CountrySelector);
