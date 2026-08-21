"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface ScrollableSidebarProps {
  children: ReactNode;
}

export function ScrollableSidebar({ children }: ScrollableSidebarProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isScrollingRef = useRef(false);
  const animationFrameRef = useRef<number>(0);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    // Smooth scroll animation
    const smoothScroll = (targetScroll: number) => {
      const start = scrollContainer.scrollTop;
      const distance = targetScroll - start;
      const duration = 300; // milliseconds
      let startTime: number | null = null;

      const animation = (currentTime: number) => {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);

        // Easing function (ease-out-cubic)
        const easeOutCubic = 1 - Math.pow(1 - progress, 3);

        scrollContainer.scrollTop = start + distance * easeOutCubic;

        if (progress < 1) {
          animationFrameRef.current = requestAnimationFrame(animation);
        } else {
          isScrollingRef.current = false;
        }
      };

      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }

      isScrollingRef.current = true;
      animationFrameRef.current = requestAnimationFrame(animation);
    };

    // Handle wheel events
    const handleWheel = (e: WheelEvent) => {
      const { scrollTop, scrollHeight, clientHeight } = scrollContainer;
      const isScrollable = scrollHeight > clientHeight;

      if (isScrollable) {
        e.preventDefault();
        e.stopPropagation();

        // Calculate target scroll position
        const scrollSpeed = 1.2; // Adjust for faster/slower scrolling
        const targetScroll = Math.max(
          0,
          Math.min(
            scrollHeight - clientHeight,
            scrollTop + e.deltaY * scrollSpeed
          )
        );

        smoothScroll(targetScroll);
      }
    };

    // Add wheel event listener with passive: false to allow preventDefault
    scrollContainer.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      scrollContainer.removeEventListener("wheel", handleWheel);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={scrollRef}
      className="docs-scrollbar sticky top-13.25 h-[calc(100vh-3.25rem)] overflow-x-hidden overflow-y-auto pt-6"
      style={{
        overscrollBehavior: "contain",
        WebkitOverflowScrolling: "touch",
        scrollBehavior: "auto",
        willChange: "scroll-position",
      }}
    >
      {children}
    </div>
  );
}
