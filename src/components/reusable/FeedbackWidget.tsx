"use client";

import { useState } from "react";
import { Lottie } from "lottie-react";
import happyEmoji from "../../../public/images/shared/emoji/happylottie.json";
import neutralEmoji from "../../../public/images/shared/emoji/Neutrallottie.json";
import sadEmoji from "../../../public/images/shared/emoji/sadlottie.json";
import { Text } from "../common/layout";

type FeedbackRating = "sad" | "neutral" | "happy";

interface FeedbackWidgetProps {
  docSlug: string;
  docTitle?: string;
}

const feedbackOptions = [
  {
    rating: "sad" as const,
    label: "Sad feedback",
    animation: sadEmoji,
  },
  {
    rating: "neutral" as const,
    label: "Neutral feedback",
    animation: neutralEmoji,
  },
  {
    rating: "happy" as const,
    label: "Happy feedback",
    animation: happyEmoji,
  },
];

export default function FeedbackWidget({ docSlug, docTitle }: FeedbackWidgetProps) {
  const [submitted, setSubmitted] = useState(false);
  const [hoveredRating, setHoveredRating] = useState<FeedbackRating | null>(null);

  const handleSelect = (rating: FeedbackRating) => {
    setSubmitted(true);

    // check the values
    console.log("Feedback Submitted:", {
      docSlug,
      docTitle,
      rating,
      timestamp: new Date().toISOString(),
    });
  };

  return (
    <section className="mt-4 space-y-6 border-t border-slate-200 pt-4 lg:pt-6">
      <Text variant="heading4" weight="semibold" className="md:text-[26px]!">
        Related Articles
      </Text>
      <div className="rounded-lg border border-slate-200/60 bg-slate-100/70 p-8 text-center">
        {submitted ? (
          <Text variant="labelLarge" weight="regular">
            Thank you for your feedback!
          </Text>
        ) : (
          <>
            <Text variant="labelLarge" weight="regular" className="pb-4">
              Did this answer your question?
            </Text>

            <div className="flex justify-center gap-6">
              {feedbackOptions.map(({ rating, label, animation }) => {
                const isHovered = hoveredRating === rating;

                return (
                  <button
                    key={rating}
                    type="button"
                    onClick={() => handleSelect(rating)}
                    onMouseEnter={() => setHoveredRating(rating)}
                    onMouseLeave={() => setHoveredRating(null)}
                    className="size-12 transition-transform hover:scale-125 focus:outline-none"
                    aria-label={label}
                  >
                    <Lottie
                      key={`${rating}-${isHovered}`}
                      src={animation}
                      autoplay={isHovered}
                      loop={false}
                      className="size-full"
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
