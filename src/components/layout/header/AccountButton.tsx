"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { APP_URL, menuItems, shortName, signOutUrl, useClientAuth } from "@/lib/clientAuth";
import { cn } from "@/lib/utils";

interface AccountButtonProps {
  variant?: "default" | "rounded";
  size?: "md" | "lg";
  className?: string;
}

/**
 * "Get Started" button that turns into an account menu, like nestnepal.com's
 * client-area button. Login state comes from the ns_* cookies the v2 app sets.
 */
export function AccountButton({ variant = "default", size = "lg", className }: AccountButtonProps) {
  const { loggedIn, name, orgType } = useClientAuth();
  const [open, setOpen] = useState(false);

  // Before the cookie is read (and on the server) keep the plain CTA, so nothing flickers.
  if (loggedIn === null) {
    return (
      <Link href={`${APP_URL}/login`}>
        <Button variant={variant} size={size} className={className}>
          Get Started
        </Button>
      </Link>
    );
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            variant={variant}
            size={size}
            className={cn("group", className)}
            aria-label={
              loggedIn ? `Open account menu for ${name || "your account"}` : "Sign in menu"
            }
          />
        }
      >
        {loggedIn ? (
          <>
            <Avatar name={name} className="size-6 text-xs" />
            <span>{name ? shortName(name) : "My Account"}</span>
          </>
        ) : (
          <span>Get Started</span>
        )}
        <ChevronDown className="size-4 transition-transform duration-200 group-aria-expanded:rotate-180" />
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={10}
        positionerClassName="z-[120]"
        className="w-[300px] rounded-lg border border-gray-200 bg-white p-0 text-[#1f2937] shadow-2xl"
      >
        <div className="flex flex-col px-5" onClick={() => setOpen(false)}>
          {loggedIn ? (
            <>
              <div className="flex items-center gap-3 py-4">
                <Avatar name={name} className="bg-primary size-10 text-base text-white" />
                <div className="min-w-0">
                  <p className="truncate text-base font-semibold">Hi, {name || "there"}</p>
                  <p className="text-sm text-gray-500">Welcome back to Nest SMS.</p>
                </div>
              </div>
              <Divider />
              <Section title="My Account">
                {menuItems(orgType).map((item) => (
                  <PanelLink key={item.label} href={item.href}>
                    {item.label}
                  </PanelLink>
                ))}
              </Section>
              <Divider />
              <div className="py-4">
                {/* Only rendered client-side (loggedIn is null on the server), so window is safe. */}
                <a
                  href={signOutUrl()}
                  className="text-[15px] font-medium text-red-600 underline underline-offset-2 hover:text-red-700"
                >
                  Sign Out
                </a>
              </div>
            </>
          ) : (
            <>
              <Section title="Registered Users">
                <p className="text-[15px]">Have an account? Sign in now.</p>
                <PanelLink href={`${APP_URL}/login`}>Sign In</PanelLink>
              </Section>
              <Divider />
              <Section title="New Customer">
                <p className="text-[15px]">New to Nest SMS? Create an account to start sending.</p>
                <PanelLink href={`${APP_URL}/register`}>Create an Account</PanelLink>
              </Section>
              <Divider />
              <Section title="Quick Links">
                <PanelLink href="/docs">API Docs</PanelLink>
                <PanelLink href="/sms-length-calculator">SMS Length Calculator</PanelLink>
                <PanelLink href="/contact-us">Contact Sales</PanelLink>
              </Section>
            </>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}

function Avatar({ name, className }: { name: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full bg-white/20 font-semibold",
        className,
      )}
    >
      {(name.charAt(0) || "U").toUpperCase()}
    </span>
  );
}

function Divider() {
  return <div className="h-px bg-gray-200" />;
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-2 py-4">
      <h3 className="text-xs font-medium tracking-wider text-gray-500 uppercase">{title}</h3>
      {children}
    </div>
  );
}

function PanelLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="text-primary text-[15px] font-medium underline underline-offset-2 hover:opacity-80"
    >
      {children}
    </Link>
  );
}
