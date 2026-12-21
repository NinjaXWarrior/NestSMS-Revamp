import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Text } from "../common/layout";

export interface TimelineStep {
  /** Unique key for the step. */
  id: string;
  title?: ReactNode;
  description?: ReactNode;
  /** Anything shown under the text: a video, image, code block, form... */
  content?: ReactNode;
}

interface StepTimelineProps {
  steps: TimelineStep[];
  className?: string;
}

/**
 * Numbered vertical steps joined by a line, always expanded.
 *
 * @example
 * <StepTimeline
 *   steps={[
 *     { id: "contacts", title: "Add contacts", description: "Upload a CSV.", content: <Video /> },
 *     { id: "send", title: "Send", description: "Press Send." },
 *   ]}
 * />
 */
export default function StepTimeline({ steps, className }: StepTimelineProps) {
  return (
    <ol className={className}>
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        return (
          <li key={step.id} className="flex gap-4 sm:gap-6">
            <div className="flex flex-col items-center">
              <span
                aria-hidden="true"
                className="bg-primary/80 flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white tabular-nums"
              >
                {index + 1}
              </span>
              {!isLast && <span aria-hidden="true" className="w-px flex-1 bg-slate-200" />}
            </div>
            <div className={cn("min-w-0 flex-1", !isLast && "pb-12")}>
              {step.title && (
                <Text
                  as="h4"
                  variant="heading4"
                  weight="semibold"
                  className="pt-0.5 text-lg! font-semibold text-[#1F2937] lg:text-xl!"
                >
                  <span className="sr-only">Step {index + 1}: </span>
                  {step.title}
                </Text>
              )}
              {step.description && (
                <Text
                  variant="paragraphSmall"
                  className="mt-1.5 max-w-3xl text-base! leading-relaxed text-[#374151]"
                >
                  {step.description}
                </Text>
              )}
              {/* Phones: content spans the full width, under the number column (size-8 + gap-4 = 3rem). */}
              {step.content && <div className="mt-5 -ml-12 sm:ml-0">{step.content}</div>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
