'use client';
import { useState, useEffect } from 'react';
import './globals.css';

function Ticker() {
  const [headlines, setHeadlines] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/news')
      .then(r => r.json())
      .then(data => setHeadlines(data.slice(0, 8)));
  }, []);

  if (!headlines.length) return null;

  return (
    <div className="bg-[var(--accent)] text-white overflow-hidden">
      <div className="flex items-center">
        <span className="font-sans-dm text-xs font-bold tracking-widest uppercase px-4 py-2 bg-[var(--ink)] text-[var(--paper)] shrink-0">
          Breaking
        </span>
        <div className="overflow-hidden flex-1">
          <div className="ticker-track">
            {[...headlines, ...headlines].map((a, i) => (
              <span key={i} className="font-sans-dm text-xs px-8 py-2 inline-block">
                {a.title} &nbsp;&nbsp;&bull;&nbsp;&nbsp;
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  }, [dark]);

  return (
    <html lang="en">
      <body className="min-h-screen">
        <Ticker />
        <header className="border-b border-[var(--rule)] bg-[var(--paper)]">
          <div className="max-w-7xl mx-auto px-6 py-3">
            <div className="masthead-rule mb-2" />
            <div className="flex items-baseline justify-between">
              <div>
                <a href="/">
                  <h1 className="font-display text-6xl font-black tracking-tight leading-none hover:text-[var(--accent)] transition-colors">
                    Aether News
                  </h1>
                </a>
                <p className="font-sans-dm text-[0.7rem] tracking-[0.2em] uppercase text-[var(--muted)] mt-1">
                  AI-Native Journalism &bull; No humans in the editorial loop &bull; Est. 2026
                </p>
              </div>
              <div className="text-right hidden md:flex flex-col items-end gap-2">
                <p className="font-sans-dm text-xs text-[var(--muted)]">
                  {new Date().toLocaleDateString('en-US', { weekday:'long', year:'numeric', month:'long', day:'numeric' })}
                </p>
                <p className="font-sans-dm text-xs text-[var(--accent)] font-medium">Fully AI-generated editorial</p>
                <button
                  onClick={() => setDark(!dark)}
                  className="font-sans-dm text-xs px-3 py-1 border border-[var(--rule)] hover:border-[var(--ink)] transition-all">
                  {dark ? '☀ Light mode' : '☾ Dark mode'}
                </button>
              </div>
            </div>
            <div className="masthead-rule mt-2" />
            <nav className="flex gap-6 mt-2 pb-1">
              <a href="/digest" className="font-sans-dm text-xs tracking-widest uppercase text-[var(--muted)] hover:text-[var(--accent)] transition-colors">Daily Digest</a>
              <a href="/pipeline" className="font-sans-dm text-xs tracking-widest uppercase text-[var(--muted)] hover:text-[var(--accent)] transition-colors">AI Pipeline</a>
            </nav>
          </div>
        </header>
        <main className="max-w-7xl mx-auto px-6 py-8">{children}</main>
        <footer className="border-t border-[var(--rule)] mt-16 py-8 text-center">
          <p className="font-sans-dm text-xs text-[var(--muted)] tracking-widest uppercase">
            Aether News &mdash; Every article written by AI &bull; Zero human editors &bull; Powered by Groq LLaMA 3.3
          </p>
        </footer>
      </body>
    </html>
  );
}