import type { Metadata, Viewport } from "next";
import "@fontsource/unbounded/600.css";
import "@fontsource/unbounded/700.css";
import "@fontsource/unbounded/800.css";
import "@fontsource/unbounded/900.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import { Cursor } from "@/components/ui/cursor";
import { SkipLink } from "@/components/ui/skip-link";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { SEO } from "@/constants/content";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://auriga.example.com"),
  title: {
    default: SEO.title,
    template: `%s — AURIGA`,
  },
  description: SEO.description,
  keywords: [
    "supercarro",
    "carro esportivo",
    "engenharia italiana",
    "AURIGA",
    "performance automotiva",
  ],
  openGraph: {
    title: SEO.title,
    description: SEO.description,
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: SEO.title,
    description: SEO.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // `suppressHydrationWarning` on <html>/<body> only silences mismatches on
  // THESE two elements' own attributes — not their children, and not the
  // rest of the tree. It's here because browser extensions (ColorZilla,
  // Grammarly, password managers, etc.) inject attributes like
  // `cz-shortcut-listen` into <body> before React hydrates, which is a
  // client-only difference with no bearing on app correctness. This is the
  // fix Next.js's own docs recommend for exactly this situation — it does
  // not mask real hydration bugs elsewhere in the tree.
  return (
    <html lang="pt-BR" className="dark" suppressHydrationWarning>
      <body
        className="bg-obsidian font-body text-bone"
        suppressHydrationWarning
      >
        <SkipLink />
        <Cursor />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
