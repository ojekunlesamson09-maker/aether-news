'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function DigestPage() {
  const [digest, setDigest] = useState('');
  const [headlines, setHeadlines] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/news')
      .then(r => r.json())
      .then(async (articles) => {
        setHeadlines(articles.slice(0, 8));
        const headlineList = articles.slice(0, 8).map((a: any) => a.title).join('\n');
        const res = await fetch('/api/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: headlineList,
            type: 'digest'
          }),
        });
        const data = await res.json();
        setDigest(data.content || '');
        setLoading(false);
      });
  }, []);

  return (
    <div className="max-w-3xl mx-auto fade-up">
      <Link href="/" className="font-sans-dm text-xs tracking-widest uppercase text-[var(--muted)] hover:text-[var(--ink)] transition-colors mb-8 inline-block">
        ← Back to front page
      </Link>

      <div className="border-b-2 border-[var(--ink)] pb-6 mb-8">
        <p className="category-pill mb-2">Daily Briefing</p>
        <h1 className="font-display text-5xl font-black leading-tight mb-3">Today's AI Digest</h1>
        <p className="byline">Compiled by Aether AI Newsroom &bull; {new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'})}</p>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center h-64 gap-4">
          <div className="w-8 h-8 border-2 border-[var(--ink)] border-t-transparent rounded-full animate-spin" />
          <p className="font-sans-dm text-sm text-[var(--muted)] tracking-widest uppercase">AI editor compiling today's briefing…</p>
        </div>
      ) : (
        <>
          <div className="prose mb-12">
            {digest.split('\n').filter(Boolean).map((p, i) => (
              <p key={i} className={`leading-relaxed mb-5 text-[1.05rem] ${i === 0 ? 'font-semibold text-xl' : ''}`}>{p}</p>
            ))}
          </div>

          <div className="border-t border-[var(--rule)] pt-8">
            <h2 className="font-display text-2xl font-bold mb-6">Stories in this briefing</h2>
            <div className="divide-y divide-[var(--rule)]">
              {headlines.map((a, i) => (
                <Link key={a.url} href={`/article/${encodeURIComponent(a.url)}`}
                  className="block py-4 group">
                  <span className="category-pill">{a.source?.name}</span>
                  <h3 className="font-display text-lg font-bold mt-1 group-hover:text-[var(--accent)] transition-colors">{a.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}