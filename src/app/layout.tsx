import type { Metadata } from "next";
import { fontGeist } from "@/lib/fonts";
import { LocaleProvider } from "@/lib/i18n/LocaleProvider";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/providers/ThemeProvider";
import "./globals.css";
import Chatwoot from "@/components/reusable/Chatwoot";
import ScrollToTop from "@/components/reusable/ScrollToTop";
import Signature from "../components/home/Signature";

export const metadata: Metadata = {
  title: "Nest SMS | Bulk SMS Service in Nepal | SMS Marketing Platform",
  description:
    "Nest SMS provides Bulk SMS Service in Nepal. Send OTPs, promotional SMS, alerts and reminders instantly with fast, reliable and secure SMS in real time.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
      "max-video-preview": -1,
      "max-image-preview": "none",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", fontGeist.variable)}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider
          attribute="data-docs-theme"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <Signature />
          <Chatwoot />
          <ScrollToTop />
          <LocaleProvider>{children}</LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
