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
    <section className="py-8">
      <FlexRow className="items-center gap-8">
        <SearchBar
          value={value}
          onChange={onQueryChange}
          placeholder="Search for articles..."
          className="flex-1 self-end! text-black!"
        />
        <ShareTo className="shrink-0" />
      </FlexRow>
    </section>
  );
};

export default FaqSearch;
