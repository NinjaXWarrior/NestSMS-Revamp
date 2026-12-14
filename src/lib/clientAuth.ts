"use client";

import { useEffect, useState } from "react";

/**
 * Shared-login helpers. The v2 app (myaccount.nestsms.com) sets non-HttpOnly
 * marker cookies on the parent nestsms.com domain from /api/auth/me
 * (FConsolidated src/lib/landingAuth.ts). They hold no secret: the real session
 * stays in the app's HttpOnly cookies, so this is a UI hint only.
 */
export const APP_URL = "https://myaccount.nestsms.com";
const MAX_NAME_LENGTH = 15;

export type OrgType = "business" | "reseller" | "platform";
export interface AuthState {
  loggedIn: boolean | null; // null until read on the client (matches the server render)
  name: string;
  orgType: OrgType;
}

/**
 * Cookie names carry the environment (ns_logged_in.prod / ns_logged_in.dev) so
 * dev.nestsms.com ignores production's .nestsms.com cookies. Must match
 * markerEnv() in FConsolidated: nestsms.com -> prod, dev.nestsms.com -> dev.
 */
export function cookieEnv(hostname: string): string {
  const site = hostname.toLowerCase().replace(/^www\./, "");
  return site === "nestsms.com" ? "prod" : site.split(".")[0];
}

function readCookie(base: string): string {
  const name = `${base}.${cookieEnv(window.location.hostname)}`;
  const hit = document.cookie.split("; ").find((c) => c.startsWith(`${name}=`));
  if (!hit) return "";
  try {
    return decodeURIComponent(hit.slice(name.length + 1)).trim();
  } catch {
    return "";
  }
}

export function readAuthState(): AuthState {
  const org = readCookie("ns_org_type");
  return {
    loggedIn: readCookie("ns_logged_in") === "1",
    name: readCookie("ns_user_name").replace(/\s+/g, " "),
    orgType: org === "reseller" || org === "platform" ? org : "business",
  };
}

export function shortName(name: string): string {
  const chars = Array.from(name);
  return chars.length > MAX_NAME_LENGTH
    ? `${chars.slice(0, MAX_NAME_LENGTH).join("").trimEnd()}…`
    : name;
}

export function useClientAuth(): AuthState {
  const [state, setState] = useState<AuthState>({ loggedIn: null, name: "", orgType: "business" });
  useEffect(() => {
    const sync = () => setState(readAuthState());
    sync();
    // Pick up a login/logout done in another tab, or after a bfcache restore.
    window.addEventListener("focus", sync);
    window.addEventListener("pageshow", sync);
    return () => {
      window.removeEventListener("focus", sync);
      window.removeEventListener("pageshow", sync);
    };
  }, []);
  return state;
}

const ADMIN_PREFIX: Record<OrgType, string> = {
  business: "",
  reseller: "/reseller",
  platform: "/admin",
};

/** Account links per portal; admin/reseller only get routes that exist there. */
export function menuItems(orgType: OrgType): { label: string; href: string }[] {
  const p = `${APP_URL}${ADMIN_PREFIX[orgType]}`;
  if (orgType === "business") {
    return [
      { label: "Dashboard", href: `${p}/dashboard` },
      { label: "Send SMS", href: `${p}/send-sms` },
      { label: "Load Credits", href: `${p}/payments` },
      { label: "SMS Reports", href: `${p}/sms-report/sent-sms` },
      { label: "Contacts", href: `${p}/contacts` },
      { label: "Templates", href: `${p}/templates` },
      { label: "API & Webhooks", href: `${p}/api-integration/api-token` },
      { label: "Settings", href: `${p}/settings/profile` },
    ];
  }
  return [
    { label: "Dashboard", href: `${p}/dashboard` },
    { label: "Clients", href: `${p}/clients` },
    ...(orgType === "reseller" ? [{ label: "SMS Reports", href: `${p}/sms-report/sent-sms` }] : []),
    { label: "API Tokens", href: `${p}/api-integration/api-token` },
    { label: "Settings", href: `${p}/settings/profile` },
  ];
}

/** The app's root page is its logout confirmation; ?next= brings the user back here. */
export function signOutUrl(): string {
  return `${APP_URL}/?next=${encodeURIComponent(window.location.href)}`;
}
