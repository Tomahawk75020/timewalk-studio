import type { Metadata } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Timewalk Studio | Création IA & Patrimoine | Studio Ferber Paris XX",
  description:
    "Faites dialoguer vos publics avec les grandes œuvres du patrimoine. Un studio complet, de l'idée à la diffusion, sécurisé par le Legal Data Space.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${instrumentSerif.variable} ${inter.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-studio-black text-studio-paper">
        <header className="sticky top-0 z-50 border-b border-studio-paper/10 bg-studio-black/90 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
            <Link href="/" className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center border-y-2 border-studio-brass font-serif text-xl tracking-tight text-studio-paper">
                TW
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-[14px] font-semibold uppercase tracking-[0.26em] text-studio-paper">
                  Timewalk
                </span>
                <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.28em] text-studio-brass">
                  Studio
                </span>
              </span>
            </Link>
            <nav className="hidden md:flex items-center gap-8 text-[12px] font-medium uppercase tracking-[0.28em] text-studio-paper/80">
              <Link href="/studio" className="transition hover:text-studio-brass">
                Le Studio
              </Link>
              <Link href="/droit-et-data" className="transition hover:text-studio-brass">
                Droit &amp; Data
              </Link>
              <Link
                href="/contact"
                className="rounded-sm border border-studio-brass px-4 py-2 text-studio-brass transition hover:bg-studio-brass hover:text-studio-black"
              >
                Contact
              </Link>
            </nav>
          </div>
          <nav
            aria-label="Menu mobile"
            className="flex items-center justify-between border-t border-studio-paper/10 px-6 text-[11px] font-medium uppercase tracking-[0.12em] text-studio-paper/80 md:hidden"
          >
            <Link href="/studio" className="py-4 transition hover:text-studio-brass">
              Le Studio
            </Link>
            <Link href="/droit-et-data" className="py-4 transition hover:text-studio-brass">
              Droit &amp; Data
            </Link>
            <Link href="/contact" className="py-4 text-studio-brass">
              Contact
            </Link>
          </nav>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-studio-brass/40 bg-studio-anthracite py-12 px-6">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-[12px] font-medium uppercase tracking-[0.28em] text-studio-brass">
                Studio Ferber Paris XX
              </p>
              <p className="mt-1 text-xs text-studio-slate">
                SAS Timewalk Studio, 6 rue Pierre Mouillard, 75020 Paris
              </p>
            </div>
            <div className="flex items-center gap-6 text-[12px] uppercase tracking-[0.28em] text-studio-slate">
              <a
                href="https://www.linkedin.com/company/timewalkstudio/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-studio-paper"
              >
                LinkedIn
              </a>
              <span className="text-studio-paper/30">|</span>
              <span>Sécurisé Legal Data Space</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
