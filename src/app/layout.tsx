import type { Metadata, Viewport } from "next";
import Link from "next/link";
import Script from "next/script";
import "./globals.css";
import { Nav } from "@/components/nav";
import { ConsentGate } from "@/components/consent-gate";

export const metadata: Metadata = {
  title: "Halte — un endroit où souffler",
  description:
    "Compagnon de bien-être fondé sur l'IA : un espace d'écoute, des exercices de respiration et un journal d'humeur. Ne remplace pas un professionnel de santé.",
  manifest: "/manifest.webmanifest",
  icons: { apple: "/icon-180.png" },
  appleWebApp: { capable: true, title: "Halte", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  themeColor: "#f6f1ea",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className="h-full antialiased">
      <head>
        <link rel="stylesheet" href="/guide.css" />
      </head>
      <body className="min-h-full flex flex-col">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 bg-paper px-3 py-2 rounded-lg"
        >
          Aller au contenu
        </a>
        <header className="sticky top-0 z-30 backdrop-blur-md bg-sand/75 border-b border-line/70">
          <div className="mx-auto max-w-5xl px-4 sm:px-5 h-16 flex items-center justify-between gap-1 sm:gap-3">
            <Link href="/" className="flex items-center gap-2.5 shrink-0">
              <span aria-hidden className="inline-block size-7 rounded-full bg-sage/80 ring-4 ring-mist" />
              <span className="font-serif text-xl tracking-tight hidden min-[420px]:inline">Halte</span>
            </Link>
            <Nav />
          </div>
        </header>

        <main id="contenu" className="flex-1 flex flex-col">
          {children}
        </main>

        <footer className="border-t border-line/70 mt-12">
          <div className="mx-auto max-w-5xl px-5 py-6 text-sm text-ink-soft flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between">
            <p>
              Halte est une IA, pas un·e psychologue. Elle ne pose pas de diagnostic et ne remplace pas un professionnel de santé.
            </p>
            <Link href="/urgence" className="text-clay font-medium hover:underline shrink-0">
              Urgence : 3114 · 15 · 112
            </Link>
          </div>
        </footer>

        <ConsentGate />
        <Script src="/guide.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
