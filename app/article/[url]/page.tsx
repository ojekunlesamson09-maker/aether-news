'use client';
import { useState, useEffect, use } from 'react';
import Link from 'next/link';

export default function ArticlePage({ params }: { params: Promise<{ url: string }> }) {
  const { url } = use(params);
  const [article, setArticle] = useState<any>(null);
  const [aiContent, setAiContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [asking, setAsking] = useState(false);

  const decoded = decodeURIComponent(url);

  useEffect(() => {
    fetch(`/api/news`)
      .then(r => r.json())
      .then(async (articles) => {
        const found = articles.find((a: any) => a.url === decoded) || {
          title: decoded, description: '', source: { name: 'News' }
        };
        setArticle(found);
        const gen = await fetch('/api/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: found.title,
            description: found.description,
            source: found.source?.name
          }),
        });
        const data = await gen.json();
        setAiContent(data.content || '');
        setLoading(false);
      });
  }, [decoded]);

  async function askQuestion() {
    if (!question.trim()) return;
    setAsking(true);
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: `Answer this question about "${article?.title}": ${question}`,
        description: aiContent.slice(0, 500),
        source: 'Reader Q&A',
      }),
    });
    const data = await res.json();
    setAnswer(data.content || '');
    setAsking(false);
  }

  if (loading) return (
    <div className="flex flex-col items-center justify-center h-64 gap-4">
      <div className="w-8 h-8 border-2 border-[var(--ink)] border-t-transparent rounded-full animate-spin" />
      <p className="font-sans-dm text-sm text-[var(--muted)] tracking-widest uppercase">AI is writing the full story…</p>
    </div>
  );

  const paragraphs = aiContent.split('\n').filter(Boolean);

  return (
    <div className="max-w-3xl mx-auto fade-up">
      <Link href="/" className="font-sans-dm text-xs tracking-widest uppercase text-[var(--muted)] hover:text-[var(--ink)] transition-colors mb-8 inline-block">
        ← Back to front page
      </Link>

      {article?.urlToImage && (
        <img src={article.urlToImage} alt="" className="w-full h-80 object-cover mb-8" />
      )}

      <span className="category-pill">{article?.source?.name}</span>

      <div className="mt-4 mb-8 pb-6 border-b border-[var(--rule)]">
        <p className="byline">By Aether AI Newsroom &bull; {new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'})}</p>
        <p className="byline mt-1">AI-generated investigative report &bull; No human editors</p>
      </div>

      <article>
        {paragraphs.map((p, i) => {
          if (p.startsWith('## ')) return (
            <h2 key={i} className="font-display text-2xl font-bold mt-10 mb-4">{p.replace('## ','')}</h2>
          );
          if (p.startsWith('# ')) return (
            <h1 key={i} className="font-display text-4xl font-black leading-tight mb-6">{p.replace('# ','')}</h1>
          );
          return (
            <p key={i} className={`leading-relaxed mb-5 text-[1.05rem] ${i === 1 ? 'drop-cap' : ''}`}>{p}</p>
          );
        })}
      </article>

      <div className="mt-16 pt-8 border-t-2 border-[var(--ink)]">
        <h3 className="font-display text-2xl font-bold mb-2">Ask the AI Reporter</h3>
        <p className="font-sans-dm text-sm text-[var(--muted)] mb-6">Have a question about this story? Our AI journalist will answer.</p>
        <div className="flex gap-3">
          <input
            value={question}
            onChange={e => setQuestion(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && askQuestion()}
            placeholder="What would you like to know about this story?"
            className="flex-1 border border-[var(--rule)] bg-white px-4 py-3 font-sans-dm text-sm focus:outline-none focus:border-[var(--ink)] transition-colors"
          />
          <button onClick={askQuestion} disabled={asking}
            className="bg-[var(--ink)] text-[var(--paper)] font-sans-dm text-sm px-6 py-3 hover:bg-[var(--accent)] transition-colors disabled:opacity-50">
            {asking ? '…' : 'Ask'}
          </button>
        </div>
        {answer && (
          <div className="mt-6 p-6 bg-white border-l-4 border-[var(--accent)]">
            <p className="category-pill mb-3">AI Reporter Response</p>
            <p className="leading-relaxed text-sm">{answer}</p>
          </div>
        )}
      </div>
    </div>
  );
}