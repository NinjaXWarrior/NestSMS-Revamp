"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useFallingPhysics } from "@/hooks/useFallingPhysics";
import { useInViewTrigger } from "@/hooks/useInViewTrigger";

interface FallingTextProps {
  children?: ReactNode;
  text?: string;
  highlightWords?: string[];
  trigger?: "auto" | "scroll" | "click" | "hover";
  backgroundColor?: string;
  wireframes?: boolean;
  gravity?: number;
  mouseConstraintStiffness?: number;
  fontSize?: string;
}

export default function FallingText({
  children,
  text = "",
  highlightWords = [],
  trigger = "auto",
  backgroundColor = "transparent",
  wireframes = false,
  gravity = 1,
  mouseConstraintStiffness = 0.08,
  fontSize = "1rem",
}: FallingTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);

  const [isTriggered, setIsTriggered] = useState(trigger === "auto");
  const inView = useInViewTrigger(
    containerRef,
    0.2,
    "0px 0px -10% 0px",
    trigger === "scroll"
  );

  const shouldRun = trigger === "scroll" ? inView : isTriggered;

  useEffect(() => {
    if (children || !contentRef.current) return;

    const words = text.split(" ");
    contentRef.current.innerHTML = words
      .map(word => {
        const isHighlighted = highlightWords.some(hw => word.startsWith(hw));
        return `<span class="inline-block mx-0.5 select-none ${
          isHighlighted ? "text-cyan-500 font-bold" : ""
        }">${word}</span>`;
      })
      .join(" ");
  }, [children, text, highlightWords]);

  useFallingPhysics(containerRef, contentRef, canvasContainerRef, {
    enabled: shouldRun,
    gravity,
    mouseConstraintStiffness,
    backgroundColor,
    wireframes,
    hasChildren: Boolean(children),
  });

  const handleTrigger = () => {
    if (!isTriggered && (trigger === "click" || trigger === "hover")) {
      setIsTriggered(true);
    }
  };

  const isInteractive = trigger === "click" || trigger === "hover";

  return (
    <div
      ref={containerRef}
      className={`relative z-1 h-full w-full overflow-hidden text-center select-none ${
        isInteractive ? "cursor-pointer" : ""
      }`}
      style={{
        userSelect: "none",
        WebkitUserSelect: "none",
        msUserSelect: "none",
      }}
      onClick={trigger === "click" ? handleTrigger : undefined}
      onMouseEnter={trigger === "hover" ? handleTrigger : undefined}
    >
      <div
        ref={contentRef}
        className={`${children ? "relative h-full w-full" : "relative inline-block"} select-none`}
        style={{ fontSize, lineHeight: 1.4, userSelect: "none" }}
      >
        {children ?? null}
      </div>

      <div
        ref={canvasContainerRef}
        className="pointer-events-none absolute top-0 left-0 z-0"
      />
    </div>
  );
}
