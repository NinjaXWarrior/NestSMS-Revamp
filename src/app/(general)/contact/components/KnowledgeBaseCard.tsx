import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { Text } from "@/components/common/layout";

export interface BaseCard {
  id: string;
  title: string;
  description: string;
  icon: string;
  type: "articles" | "action";
}

export interface ArticleCard extends BaseCard {
  type: "articles";
  avatars: string[];
  extraAvatarLabel: string;
  authorCount: number;
  itemsCount: number;
  itemsLabel: string;
  link: string;
}

export interface ActionCard extends BaseCard {
  type: "action";
  buttonText: string;
  link?: string;
  href?: string;
}

export type KnowledgeBaseItem = ArticleCard | ActionCard;

interface KnowledgeBaseCardProps {
  card: KnowledgeBaseItem;
}

export function KnowledgeBaseCard({ card }: KnowledgeBaseCardProps) {
  const destination = card.link || (card.type === "action" ? card.href : "#") || "#";

  return (
    <Link href={destination} className="group h-full">
      <div className="border-border hover:border-primary flex h-full min-h-55 cursor-pointer flex-col rounded-[8px] border bg-white p-6 md:p-8">
        {/* Card Icon */}
        <div className="text-primary mb-5 flex h-10 w-10 items-center justify-center rounded-sm bg-blue-50">
          <Icon icon={card.icon} className="h-5 w-5" />
        </div>

        {/* Content Area */}
        <div className="mb-8 flex flex-1 flex-col gap-1">
          <Text as="h3" variant="heading4" weight="medium" className="text-xl! text-[#1A1A1A]!">
            {card.title}
          </Text>
          <Text variant="paragraphMedium" className="text-slate-600">
            {card.description}
          </Text>
        </div>

        {/* Footer */}
        <div className="mt-auto">
          {card.type === "articles" ? (
            <div className="flex items-center gap-4">
              {/* Avatar stack */}
              <div className="flex -space-x-2">
                {card.avatars.map((avatar, idx) => (
                  <div
                    key={idx}
                    className="relative h-7 w-7 overflow-hidden rounded-full border-2 border-white bg-slate-200"
                  >
                    <Image
                      src={"/temporary/review.jpeg"}
                      alt="Author avatar"
                      fill
                      className="size-20 object-cover"
                    />
                  </div>
                ))}
                <div className="text-primary relative z-10 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-blue-50">
                  <span className="text-[9px] font-bold">{card.extraAvatarLabel}</span>
                </div>
              </div>
              {/* Meta text */}
              <Text variant="labelMedium" className="text-slate-500">
                {card.authorCount} {card.authorCount === 1 ? "author" : "authors"}
                <span className="mx-1">•</span>
                {card.itemsCount} {card.itemsLabel}
              </Text>
            </div>
          ) : (
            <span className="bg-primary hover:bg-primary/80 inline-flex items-center justify-center rounded-md px-5 py-2.5 transition-colors focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none lg:py-3">
              <Text variant="labelMedium" weight="semibold" className="text-white">
                {card.buttonText}
              </Text>
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
