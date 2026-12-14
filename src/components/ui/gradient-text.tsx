import * as React from "react";
import { cn } from "@/lib/utils";
import styles from "./gradient-text.module.css";

const DEFAULT_GRADIENT_COLORS = ["#c94b86", "#6b68d8", "#0284b8", "#0f9673", "#bd6d46"];

export interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
  colors?: string[];
  animationSpeed?: number;
  showBorder?: boolean;
  pauseOnHover?: boolean;
  angle?: number;
}

/**
 * Renders inline text with an animated multi-stop gradient fill and optional border.
 */
export function GradientText({
  children,
  className,
  colors = DEFAULT_GRADIENT_COLORS,
  animationSpeed = 8,
  showBorder = false,
  pauseOnHover = false,
  angle = 90,
}: GradientTextProps) {
  const stops = colors.length > 1 ? [...colors, colors[0]] : colors;

  const gradientStyle: React.CSSProperties = {
    backgroundImage: `linear-gradient(${angle}deg, ${stops.join(", ")})`,
    animationDuration: `${animationSpeed}s`,
  };

  return (
    <span
      className={cn(
        styles.wrapper,
        showBorder && styles.withBorder,
        pauseOnHover && styles.pauseOnHover,
        className,
      )}
    >
      {showBorder && (
        <span className={styles.borderOverlay} style={gradientStyle} aria-hidden="true">
          <span className={styles.borderInner} />
        </span>
      )}
      <span className={styles.textContent} style={gradientStyle}>
        {children}
      </span>
    </span>
  );
}

export default GradientText;
