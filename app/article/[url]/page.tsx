'use client';
import { useState, useEffect, use } from 'react';
import Link from 'next/link';

function BiasBar({ score }: { score: number }) {
  const position = ((score + 2) / 4) * 100;
  return (
    <div className="mt-2">
      <div className="relative h-2 rounded-full bg-gradient-to-r from-blue-500 via-gray-300 to-red-500">
        <div className="absolute w-3 h-3 bg-[var(--ink)] rounded-full -top-0.5 transition-all"
          style={{ left: `calc(${position}% - 6px)` }} />
      </div>
      <div className="flex justify-between font-sans-dm text-[0.6rem] text-[var(--muted)] mt-1">
        <span>Left</span><span>Center</span><span>Right</span>
      </div>
    </div>
  );
}

function ProgressBar() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const el = document.documentElement;
      const scroll = el.scrollTop;
      const height = el.scrollHeight - el.clientHeight;
      setProgress(height > 0 ? (scroll / height) * 100 : 0);
    };
    window.addEventListener('scroll', update);
    return () => window.removeEventListener('scroll', update);
  }, []);
  return (
    <div className="fixed top-0 left-0 w-full h-1 z-50 bg-transparent">
      <div className="h-full bg-[var(--accent)] transition-all duration-100"
        style={{ width: `${progress}%` }} />
    </div>
  );
}

export default function ArticlePage({ params }: { params: Promise<{ url: string }> }) {
  const { url } = use(params);
  const [article, setArticle] = useState<any>(null);
  const [aiContent, setAiContent] = useState('');
  const [bias, setBias] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [asking, setAsking] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const [copied, setCopied] = useState(false);

  const decoded = decodeURIComponent(url);

  useEffect(() => {
    fetch(`/api/news`)
      .then(r => r.json())
      .then(async (articles) => {
        const found = articles.find((a: any) => a.url === decoded) || {
          title: decoded, description: '', source: { name: 'News' }
        };
        setArticle(found);

        const [gen, biasRes] = await Promise.all([
          fetch('/api/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              title: found.title,
              description: found.description,
              source: found.source?.name,
              type: 'article'
            }),
          }),
          fetch('/api/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              title: found.title,
              source: found.source?.name,
              type: 'bias'
            }),
          })
        ]);

        const genData = await gen.json();
        const biasData = await biasRes.json();
        setAiContent(genData.content || '');
        setBias(biasData);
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
        type: 'article'
      }),
    });
    const data = await res.json();
    setAnswer(data.content || '');
    setAsking(false);
  }

  function share(platform: string) {
    const pageUrl = window.location.href;
    const text = `${article?.title} — Read on Aether News`;
    if (platform === 'twitter') window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(pageUrl)}`);
    if (platform === 'linkedin') window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`);
    if (platform === 'copy') {
      navigator.clipboard.writeText(pageUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  const readTime = Math.ceil(aiContent.split(' ').length / 200);
  const prompt = `SYSTEM: You are a senior investigative journalist at a world-class newsroom writing with the depth of The New York Times.\n\nUSER: Write a full investigative news article (900-1200 words) about:\nHeadline: ${article?.title}\nSummary: ${article?.description}\nSource: ${article?.source?.name}`;

  if (loading) return (
    <>
      <ProgressBar />
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <div className="w-8 h-8 border-2 border-[var(--ink)] border-t-transparent rounded-full animate-spin" />
        <p className="font-sans-dm text-sm text-[var(--muted)] tracking-widest uppercase">AI editorial pipeline running…</p>
      </div>
    </>
  );

  const paragraphs = aiContent.split('\n').filter(Boolean);

  return (
    <>
      <ProgressBar />
      <div className="max-w-3xl mx-auto fade-up">
        <Link href="/" className="font-sans-dm text-xs tracking-widest uppercase text-[var(--muted)] hover:text-[var(--ink)] transition-colors mb-8 inline-block">
          ← Back to front page
        </Link>

        {article?.urlToImage && (
          <img src={article.urlToImage} alt="" className="w-full h-80 object-cover mb-8" />
        )}

        <span className="category-pill">{article?.source?.name}</span>

        <div className="mt-4 mb-6 pb-6 border-b border-[var(--rule)]">
          <p className="byline">By Aether AI Newsroom &bull; {new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'})}</p>
          <p className="byline mt-1">{readTime} min read &bull; AI-generated investigative report &bull; No human editors</p>
        </div>

        {/* Bias Meter */}
        {bias && (
          <div className="mb-8 p-4 border border-[var(--rule)] bg-white">
            <p className="font-sans-dm text-xs tracking-widest uppercase font-medium mb-3">AI Editorial Analysis</p>
            <div className="grid grid-cols-3 gap-4 mb-3">
              <div>
                <p className="font-sans-dm text-[0.65rem] text-[var(--muted)] uppercase tracking-wider">Bias</p>
                <p className="font-sans-dm text-sm font-medium">{bias.bias}</p>
              </div>
              <div>
                <p className="font-sans-dm text-[0.65rem] text-[var(--muted)] uppercase tracking-wider">Credibility</p>
                <p className="font-sans-dm text-sm font-medium">{bias.credibility}</p>
              </div>
              <div>
                <p className="font-sans-dm text-[0.65rem] text-[var(--muted)] uppercase tracking-wider">Tone</p>
                <p className="font-sans-dm text-sm font-medium">{bias.tone}</p>
              </div>
            </div>
            <BiasBar score={bias.biasScore || 0} />
            <p className="font-sans-dm text-xs text-[var(--muted)] mt-2">{bias.summary}</p>
          </div>
        )}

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

        {/* Social Share */}
        <div className="mt-10 pt-6 border-t border-[var(--rule)] flex items-center gap-4">
          <p className="font-sans-dm text-xs tracking-widest uppercase text-[var(--muted)]">Share</p>
          <button onClick={() => share('twitter')}
            className="font-sans-dm text-xs px-4 py-2 border border-[var(--rule)] hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)] transition-all">
            X / Twitter
          </button>
          <button onClick={() => share('linkedin')}
            className="font-sans-dm text-xs px-4 py-2 border border-[var(--rule)] hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)] transition-all">
            LinkedIn
          </button>
          <button onClick={() => share('copy')}
            className="font-sans-dm text-xs px-4 py-2 border border-[var(--rule)] hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)] transition-all">
            {copied ? '✓ Copied!' : 'Copy Link'}
          </button>
        </div>

        {/* How this was written */}
        <div className="mt-6 border border-[var(--rule)]">
          <button onClick={() => setShowPrompt(!showPrompt)}
            className="w-full flex items-center justify-between px-4 py-3 font-sans-dm text-xs tracking-widest uppercase hover:bg-white transition-colors">
            <span>How this article was written</span>
            <span>{showPrompt ? '▲' : '▼'}</span>
          </button>
          {showPrompt && (
            <div className="px-4 pb-4 border-t border-[var(--rule)]">
              <p className="font-sans-dm text-xs text-[var(--muted)] mt-3 mb-2">AI prompt used to generate this article:</p>
              <pre className="bg-white p-3 text-xs font-mono text-[var(--muted)] whitespace-pre-wrap border border-[var(--rule)]">{prompt}</pre>
            </div>
          )}
        </div>

        {/* Q&A */}
        <div className="mt-12 pt-8 border-t-2 border-[var(--ink)]">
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
    </>
  );
}