"use client";

import { memo, ReactNode, useEffect, useRef } from "react";

interface DropdownProps {
  open: boolean;
  onClose: () => void;
  trigger: ReactNode;
  content: ReactNode;
  className?: string;
}

function Dropdown({
  open,
  onClose,
  trigger,
  content,
  className = "relative w-full",
}: DropdownProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open, onClose]);

  return (
    <div ref={ref} className={className}>
      {trigger}
      {open && (
        <div className="absolute top-full left-0 z-1000 mt-1 w-full rounded-md border border-gray-200 bg-white shadow-lg">
          {content}
        </div>
      )}
    </div>
  );
}

export default memo(Dropdown);
