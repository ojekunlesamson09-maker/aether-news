import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aether News — AI-Native Journalism",
  description: "Real reporting produced by an AI editorial pipeline with no humans in the loop.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <header className="border-b border-[var(--rule)] bg-[var(--paper)]">
          <div className="max-w-7xl mx-auto px-6 py-3">
            <div className="masthead-rule mb-2" />
            <div className="flex items-baseline justify-between">
              <div>
                <h1 className="font-display text-6xl font-black tracking-tight leading-none">Aether News</h1>
                <p className="font-sans-dm text-[0.7rem] tracking-[0.2em] uppercase text-[var(--muted)] mt-1">
                  AI-Native Journalism &bull; No humans in the editorial loop &bull; Est. 2026
                </p>
              </div>
              <div className="text-right hidden md:block">
                <p className="font-sans-dm text-xs text-[var(--muted)]">
                  {new Date().toLocaleDateString('en-US', { weekday:'long', year:'numeric', month:'long', day:'numeric' })}
                </p>
                <p className="font-sans-dm text-xs text-[var(--accent)] mt-1 font-medium">Fully AI-generated editorial</p>
              </div>
            </div>
            <div className="masthead-rule mt-2" />
          </div>
        </header>
        <main className="max-w-7xl mx-auto px-6 py-8">{children}</main>
        <footer className="border-t border-[var(--rule)] mt-16 py-8 text-center">
          <p className="font-sans-dm text-xs text-[var(--muted)] tracking-widest uppercase">
            Aether News &mdash; Every article written by AI &bull; Zero human editors
          </p>
        </footer>
      </body>
    </html>
  );
}