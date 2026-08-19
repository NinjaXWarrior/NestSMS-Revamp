import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/common/icon";
import { Container, Text } from "@/components/common/layout";
import { KNOWLEDGE_BASE } from "@/constants/contact";

// --- Types ---
interface BaseCard {
  id: string;
  title: string;
  description: string;
  icon: string;
  type: "articles" | "action";
}

interface ArticleCard extends BaseCard {
  type: "articles";
  avatars: string[];
  extraAvatarLabel: string;
  authorCount: number;
  itemsCount: number;
  itemsLabel: string;
}

interface ActionCard extends BaseCard {
  type: "action";
  buttonText: string;
  href: string;
}

type KnowledgeBaseItem = ArticleCard | ActionCard;

// --- Main Component ---
export default function KnowledgeBaseSection() {
  const cards = KNOWLEDGE_BASE as KnowledgeBaseItem[];

  return (
    <Container as="section" className="bg-white py-12">
      {/* Header & Search */}
      <div className="mx-auto mb-16 flex max-w-3xl flex-col items-center text-center">
        <Text
          as="h2"
          variant="displaySmall"
          weight="bold"
          className="mb-10 text-slate-900"
        >
          Nest SMS Help & Knowledge Base
        </Text>

        {/* Search Input */}
        <div className="relative w-full">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-5">
            <Icon name="lucide:search" className="h-5 w-5 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Search for articles..."
            className="w-full rounded-xl border border-slate-200 bg-white py-4 pr-6 pl-14 text-slate-900 shadow-sm transition-colors placeholder:text-slate-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
            aria-label="Search the knowledge base"
          />
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {cards.map(card => (
          <div
            key={card.id}
            className="flex min-h-55 flex-col rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
          >
            {/* Card Icon */}
            <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Icon name={card.icon} className="h-5 w-5" />
            </div>

            {/* Content Area */}
            <div className="mb-8 flex flex-1 flex-col gap-2">
              <Text
                as="h3"
                variant="heading4"
                weight="bold"
                className="text-slate-900"
              >
                {card.title}
              </Text>
              <Text variant="paragraphMedium" className="text-slate-600">
                {card.description}
              </Text>
            </div>

            {/* Footer Area (Conditional Rendering based on Type) */}
            <div className="mt-auto">
              {card.type === "articles" ? (
                <div className="flex items-center gap-4">
                  {/* Avatar Stack */}
                  <div className="flex -space-x-2">
                    {card.avatars.map((avatar, idx) => (
                      <div
                        key={idx}
                        className="relative h-7 w-7 overflow-hidden rounded-full border-2 border-white bg-slate-200"
                      >
                        <Image
                          src={avatar}
                          alt="Author avatar"
                          fill
                          className="object-cover"
                        />
                      </div>
                    ))}
                    <div className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-blue-50 text-blue-600">
                      <span className="text-[9px] font-bold">
                        {card.extraAvatarLabel}
                      </span>
                    </div>
                  </div>

                  {/* Meta Text */}
                  <Text variant="labelMedium" className="text-slate-500">
                    {card.authorCount}{" "}
                    {card.authorCount === 1 ? "author" : "authors"}{" "}
                    <span className="mx-1">•</span> {card.itemsCount}{" "}
                    {card.itemsLabel}
                  </Text>
                </div>
              ) : (
                <Link
                  href={card.href}
                  className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-2.5 transition-colors hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
                >
                  <Text
                    variant="labelMedium"
                    weight="semibold"
                    className="text-white"
                  >
                    {card.buttonText}
                  </Text>
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
}
