'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

const CATEGORIES = ['general','technology','business','science','health','sports','entertainment'];

export default function Home() {
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('general');

  useEffect(() => {
    setLoading(true);
    fetch(`/api/news?category=${category}`)
      .then(r => r.json())
      .then(data => { setArticles(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [category]);

  return (
    <div>
      <nav className="flex gap-1 flex-wrap mb-8 border-b border-[var(--rule)] pb-4">
        {CATEGORIES.map(c => (
          <button key={c} onClick={() => setCategory(c)}
            className={`font-sans-dm text-xs tracking-widest uppercase px-4 py-2 transition-all ${
              category === c
                ? 'bg-[var(--ink)] text-[var(--paper)]'
                : 'text-[var(--muted)] hover:text-[var(--ink)]'
            }`}>
            {c}
          </button>
        ))}
      </nav>

      {loading ? (
        <div className="flex flex-col items-center justify-center h-64 gap-4">
          <div className="w-8 h-8 border-2 border-[var(--ink)] border-t-transparent rounded-full animate-spin" />
          <p className="font-sans-dm text-sm text-[var(--muted)] tracking-widest uppercase">AI pipeline generating stories…</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
          {articles[0] && (
            <div className="md:col-span-8 md:pr-8 md:border-r border-[var(--rule)] mb-8 md:mb-0">
              <Link href={`/article/${encodeURIComponent(articles[0].url)}`} className="article-card block group">
                {articles[0].urlToImage && (
                  <img src={articles[0].urlToImage} alt="" className="w-full h-72 object-cover mb-5" />
                )}
                <span className="category-pill">{articles[0].source?.name}</span>
                <h2 className="font-display text-4xl font-bold leading-tight mt-2 mb-3 transition-colors duration-200">{articles[0].title}</h2>
                <p className="text-[var(--muted)] text-lg leading-relaxed mb-4">{articles[0].description}</p>
                <p className="byline">By Aether AI Newsroom &bull; {new Date(articles[0].publishedAt).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'})}</p>
              </Link>
            </div>
          )}

          <div className="md:col-span-4 md:pl-8 divide-y divide-[var(--rule)]">
            {articles.slice(1, 5).map((a, i) => (
              <Link key={a.url} href={`/article/${encodeURIComponent(a.url)}`}
                className="article-card block group py-5 first:pt-0 fade-up"
                style={{ animationDelay: `${i * 80}ms` }}>
                <span className="category-pill">{a.source?.name}</span>
                <h2 className="font-display text-lg font-bold leading-snug mt-1 mb-2 transition-colors duration-200">{a.title}</h2>
                <p className="byline">{new Date(a.publishedAt).toLocaleDateString('en-US',{month:'short',day:'numeric'})}</p>
              </Link>
            ))}
          </div>

          <div className="md:col-span-12 mt-10 pt-8 border-t border-[var(--rule)] grid grid-cols-1 md:grid-cols-3 gap-8">
            {articles.slice(5, 11).map((a, i) => (
              <Link key={a.url} href={`/article/${encodeURIComponent(a.url)}`}
                className="article-card block group fade-up"
                style={{ animationDelay: `${i * 60}ms` }}>
                {a.urlToImage && (
                  <img src={a.urlToImage} alt="" className="w-full h-40 object-cover mb-3" />
                )}
                <span className="category-pill">{a.source?.name}</span>
                <h2 className="font-display text-xl font-bold leading-snug mt-1 mb-2 transition-colors duration-200">{a.title}</h2>
                <p className="text-sm text-[var(--muted)] line-clamp-2">{a.description}</p>
                <p className="byline mt-3">{new Date(a.publishedAt).toLocaleDateString('en-US',{month:'short',day:'numeric'})}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}