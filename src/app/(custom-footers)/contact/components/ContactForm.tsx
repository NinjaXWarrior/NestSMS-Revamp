"use client";

import * as React from "react";
import { useState } from "react";
import contactTiersData from "@/constants/pricing-plans.json";
import FormFields from "./FormFields";
import SubmitButton from "./SubmitButton";
import TierSelector from "./TierSelector";

export default function ContactForm() {
  const [selectedTier, setSelectedTier] = useState<string>("custom");
  const tiers = contactTiersData as { id: string; name: string }[];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Handle form submission logic here
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-10">
      <FormFields />
      <TierSelector
        tiers={tiers}
        selectedTier={selectedTier}
        onSelect={setSelectedTier}
      />
      <SubmitButton />
    </form>
  );
}
