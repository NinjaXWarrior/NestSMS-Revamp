"use client";

import { Container, Text } from "@/components/common/layout";
import { KNOWLEDGE_BASE } from "@/constants/contact-us";
import { useChatwoot } from "@/hooks/useChatwoot";
import { KnowledgeBaseCard, type KnowledgeBaseItem } from "./KnowledgeBaseCard";
import { KnowledgeBaseSearch } from "./KnowledgeBaseSearch";

export default function KnowledgeBaseSection() {
  const cards = KNOWLEDGE_BASE as KnowledgeBaseItem[];
  const { openChatwoot, isChatwootOpen } = useChatwoot();

  return (
    <Container
      as="section"
      className="mx-auto bg-white px-4 py-6 [contain-intrinsic-size:auto_800px] [content-visibility:auto] lg:max-w-7xl! lg:py-12"
    >
      {/* Header & Search */}
      <div className="mx-auto mb-6 flex max-w-3xl flex-col items-center text-center lg:mb-8">
        <Text as="h2" variant="displaySmall" weight="bold" className="mb-10 text-slate-900">
          Nest SMS Help &amp; Knowledge Base
        </Text>
        <KnowledgeBaseSearch />
      </div>

      {/* Card Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {cards.map((card) => {
          // Hide the chat card while Chatwoot widget is open —
          // the widget provides its own close button
          if (card.id === "chat" && isChatwootOpen) return null;

          return (
            <KnowledgeBaseCard
              key={card.id}
              card={card}
              onAction={card.id === "chat" ? openChatwoot : undefined}
            />
          );
        })}
      </div>
    </Container>
  );
}
