"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Icon from "@/components/common/icon";
import { FlexRow } from "@/components/common/layout";
import { Button } from "@/components/ui/button";
import MenuPanel from "./MenuPanel";

export function MobileNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openItemId, setOpenItemId] = useState<number | null>(3);

  const toggleItem = (id: number) => {
    setOpenItemId(prev => (prev === id ? null : id));
  };

  // locks the scroll behaviour when menu panel is opened
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
  }, [isMenuOpen]);

  return (
    <>
      {/* Top bar actions: CTA + hamburger/close toggle */}
      <FlexRow className="items-center gap-2 lg:hidden">
        <Button variant="default" size="md" className="w-auto">
          Get Started
        </Button>

        <button
          type="button"
          onClick={() => setIsMenuOpen(prev => !prev)}
          className="flex items-center justify-center rounded-sm p-2"
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
        >
          <Icon
            name={isMenuOpen ? "lucide:x" : "lucide:menu"}
            className="h-7 w-7"
            strokeWidth={2}
            aria-hidden="true"
          />
        </button>
      </FlexRow>
      {createPortal(
        <MenuPanel
          isMenuOpen={isMenuOpen}
          openItemId={openItemId}
          toggleItem={toggleItem}
        />,
        document.body
      )}{" "}
    </>
  );
}
