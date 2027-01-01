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
  metadataBase: new URL("https://halte-sandy.vercel.app"),
  openGraph: { title: "Halte", description: "Un endroit où souffler : respirer, écrire ce qui pèse, noter son humeur.", type: "website", locale: "fr_FR", images: [{ url: "/apercu.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
  manifest: "/manifest.webmanifest",
  icons: { apple: "/icon-180.png" },
  appleWebApp: { capable: true, title: "Halte", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  themeColor: "#E4D9C6",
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
        <div className="mur" aria-hidden>
          <i className="palme" />
          <i className="palme l" />
        </div>
        <header className="mx-auto w-full max-w-6xl px-5 pt-4 h-[4.5rem] flex items-center justify-between gap-3">
          <Link href="/" className="efface font-serif text-[1.75rem] sm:text-4xl leading-none">Halte</Link>
          <Nav />
          <Link href="/urgence" className="urgence">Urgence : 3114</Link>
        </header>

        <main id="contenu" className="flex-1 flex flex-col">
          {children}
        </main>

        <footer className="efface mt-12 pb-24 md:pb-4">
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
