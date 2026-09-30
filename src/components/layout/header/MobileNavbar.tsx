"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { createPortal } from "react-dom";
import { FlexRow } from "@/components/common/layout";
import { useLenis } from "@/components/providers/smooth-scroll";
import { Button } from "@/components/ui/button";
import { GET_STARTED_URL } from "@/constants/common-content";
import { AnimatedMenuIcon } from "./AnimatedMenuIcon";

const MenuPanel = dynamic(() => import("./MenuPanel"), { ssr: false });

export function MobileNavbar() {
  const lenis = useLenis();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openItemId, setOpenItemId] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  const toggleItem = (id: number) => {
    setOpenItemId((prev) => (prev === id ? null : id));
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration guard, not a cascading update
    setMounted(true);
  }, []);

  // locks the scroll behaviour when menu panel is opened
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = isMenuOpen ? "hidden" : previousOverflow;

    if (isMenuOpen) {
      lenis?.stop();
    } else {
      lenis?.start();
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      lenis?.start();
    };
  }, [isMenuOpen, lenis]);

  return (
    <>
      <FlexRow className="pointer-events-auto items-center gap-2 lg:hidden">
        <Link href={GET_STARTED_URL} passHref>
          <Button variant="default" size="md" className="w-auto">
            Get Started
          </Button>
        </Link>

        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="flex items-center justify-center rounded-sm p-2"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          <AnimatedMenuIcon isOpen={isMenuOpen} className="h-7 w-7" />
        </button>
      </FlexRow>

      {/*
        Prevents Next.js build crashes ("document is not defined").
        The server lacks a browser 'document', so this guard ensures
        the portal only attaches to the body on the client side.
      */}
      {mounted &&
        isMenuOpen &&
        createPortal(
          <MenuPanel
            isMenuOpen={isMenuOpen}
            openItemId={openItemId}
            toggleItem={toggleItem}
            onClose={() => setIsMenuOpen(false)}
          />,
          document.body,
        )}
    </>
  );
}
