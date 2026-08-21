/* eslint-disable react/forbid-elements */
interface AnimatedMenuIconProps {
  isOpen: boolean;
  className?: string;
}

export function AnimatedMenuIcon({ isOpen, className }: AnimatedMenuIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      aria-hidden="true"
    >
      {/* Top line: moves down to center and rotates 45deg */}
      <path
        d="M4 6h16"
        style={{
          transformBox: "fill-box",
          transformOrigin: "center",
          transform: isOpen
            ? "translateY(6px) rotate(45deg)"
            : "translateY(0) rotate(0deg)",
        }}
        className="transition-transform duration-300 ease-out"
      />

      {/* Middle line: fades out and shrinks */}
      <path
        d="M4 12h16"
        style={{
          transformBox: "fill-box",
          transformOrigin: "center",
          transform: isOpen ? "scaleX(0)" : "scaleX(1)",
          opacity: isOpen ? 0 : 1,
        }}
        className="transition-all duration-300 ease-out"
      />

      {/* Bottom line: moves up to center and rotates -45deg */}
      <path
        d="M4 18h16"
        style={{
          transformBox: "fill-box",
          transformOrigin: "center",
          transform: isOpen
            ? "translateY(-6px) rotate(-45deg)"
            : "translateY(0) rotate(0deg)",
        }}
        className="transition-transform duration-300 ease-out"
      />
    </svg>
  );
}
