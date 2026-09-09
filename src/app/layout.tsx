import type { Metadata } from "next";
import { fontGeist } from "@/lib/fonts";
import { LocaleProvider } from "@/lib/i18n/LocaleProvider";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/providers/ThemeProvider";
import "./globals.css";
import Chatwoot from "@/components/reusable/Chatwoot";

export const metadata: Metadata = {
  title: "Nest SMS | Bulk SMS Service in Nepal | SMS Marketing Platform",
  description:
    "Nest SMS provides Bulk SMS Service in Nepal. Send OTPs, promotional SMS, alerts and reminders instantly with fast, reliable and secure SMS in real time.",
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
        {/* <SmoothScroll> */}
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Chatwoot />
          <LocaleProvider>{children}</LocaleProvider>
        </ThemeProvider>
        {/* </SmoothScroll> */}
      </body>
    </html>
  );
}
