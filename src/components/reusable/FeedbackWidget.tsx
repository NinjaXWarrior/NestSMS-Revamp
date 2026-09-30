"use client";

import { useState } from "react";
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
    emoji: "😞",
  },
  {
    rating: "neutral" as const,
    label: "Neutral feedback",
    emoji: "😐",
  },
  {
    rating: "happy" as const,
    label: "Happy feedback",
    emoji: "😊",
  },
];

export default function FeedbackWidget({ docSlug, docTitle }: FeedbackWidgetProps) {
  const [submitted, setSubmitted] = useState(false);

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
              {feedbackOptions.map(({ rating, label, emoji }) => (
                <button
                  key={rating}
                  type="button"
                  onClick={() => handleSelect(rating)}
                  className="flex size-12 items-center justify-center rounded-full text-4xl transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 motion-reduce:transform-none"
                  aria-label={label}
                >
                  <span aria-hidden="true">{emoji}</span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
