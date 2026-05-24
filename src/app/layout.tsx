import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { CommandPalette } from "@/components/command-palette/command-palette";
import { CommandPaletteProvider } from "@/components/providers/command-palette-provider";
import AiBotWidget from "@/components/ai/ai-bot-widget";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Nebula — AI developer workspace",
    template: "%s · Nebula",
  },
  description:
    "Premium AI workspace for builders: command palette navigation, glass dashboards, and chat tuned for shipping.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} min-h-dvh bg-canvas text-foreground antialiased`}
      >
        <CommandPaletteProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:text-canvas"
          >
            Skip to main content
          </a>
          {children}
          <CommandPalette />
          <AiBotWidget />
        </CommandPaletteProvider>
      </body>
    </html>
  );
}
