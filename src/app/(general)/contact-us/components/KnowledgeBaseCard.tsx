"use client";

import Image from "next/image";
import Link from "next/link";
import {
  CircleDollarSign,
  CircleHelp,
  Landmark,
  Library,
  MessageSquare,
  Phone,
  type LucideIcon,
} from "lucide-react";
import { PROFILES } from "@/app/(marketing)/faq/_components/FaqHeader";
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
  /** If provided the card becomes a button that fires this instead of navigating */
  onAction?: () => void;
}

const CARD_ICONS: Record<string, LucideIcon> = {
  "lucide:library": Library,
  "lucide:landmark": Landmark,
  "lucide:help-circle": CircleHelp,
  "lucide:circle-dollar-sign": CircleDollarSign,
  "lucide:message-square": MessageSquare,
  "lucide:phone": Phone,
};

export function KnowledgeBaseCard({ card, onAction }: KnowledgeBaseCardProps) {
  const destination = card.link || (card.type === "action" ? card.href : "#") || "#";
  const CardIcon = CARD_ICONS[card.icon] ?? CircleHelp;

  const inner = (
    <div className="border-border hover:border-primary flex h-full min-h-55 cursor-pointer flex-col rounded-[8px] border bg-white p-6 md:p-8">
      {/* Card Icon */}
      <div className="text-primary mb-5 flex h-10 w-10 items-center justify-center rounded-sm bg-blue-50">
        <CardIcon className="size-5" aria-hidden="true" />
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
              {PROFILES.map((avatar, idx) => (
                <div
                  key={idx}
                  className="relative h-7 w-7 overflow-hidden rounded-full border-2 border-white bg-slate-200"
                >
                  <Image src={avatar.image} alt="" fill sizes="28px" className="object-cover" />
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
          <span className="bg-primary-gradient hover:bg-primary-gradient-hover focus:ring-primary inline-flex items-center justify-center rounded-md px-5 py-2.5 transition-colors focus:ring-2 focus:ring-offset-2 focus:outline-none lg:py-3">
            <Text variant="labelMedium" weight="semibold" className="text-white">
              {card.buttonText}
            </Text>
          </span>
        )}
      </div>
    </div>
  );

  if (onAction) {
    return (
      <button type="button" onClick={onAction} className="group h-full w-full text-left">
        {inner}
      </button>
    );
  }

  return (
    <Link href={destination} className="group h-full">
      {inner}
    </Link>
  );
}
