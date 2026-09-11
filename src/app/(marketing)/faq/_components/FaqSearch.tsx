"use client";

import { FlexRow } from "@/components/common/layout";
import ShareTo from "@/components/reusable/ShareTo";
import SearchBar from "./SearchBar";

interface FaqSearchProps {
  value: string;
  onQueryChange: (query: string) => void;
}

const FaqSearch = ({ value, onQueryChange }: FaqSearchProps) => {
  return (
    <section className="pb-4 sm:pb-8">
      <FlexRow className="flex-col gap-4 sm:gap-8 md:flex-row lg:items-center">
        <SearchBar
          value={value}
          onChange={onQueryChange}
          placeholder="Search for articles..."
          className="w-full flex-1 self-end! text-black!"
        />
        <ShareTo className="shrink-0" />
      </FlexRow>
    </section>
  );
};

export default FaqSearch;
