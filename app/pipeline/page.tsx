import Link from 'next/link';

export default function PipelinePage() {
  return (
    <div className="max-w-4xl mx-auto fade-up">
      <Link href="/" className="font-sans-dm text-xs tracking-widest uppercase text-[var(--muted)] hover:text-[var(--ink)] transition-colors mb-8 inline-block">
        ← Back to front page
      </Link>

      <div className="border-b-2 border-[var(--ink)] pb-6 mb-12">
        <p className="category-pill mb-2">Editorial Transparency</p>
        <h1 className="font-display text-5xl font-black leading-tight mb-3">The AI Editorial Pipeline</h1>
        <p className="text-[var(--muted)] text-lg">How Aether News produces journalism with zero humans in the editorial loop</p>
      </div>

      {/* Pipeline Steps */}
      <div className="space-y-0">
        {[
          {
            step: '01',
            title: 'Signal Detection',
            role: 'News Aggregator',
            description: 'Our system continuously monitors NewsAPI, pulling real-time headlines from hundreds of verified global sources. Stories are ranked by recency, source credibility, and topic diversity across 7 categories.',
            tech: 'NewsAPI → Next.js API Route',
            color: 'border-blue-500'
          },
          {
            step: '02',
            title: 'Editorial Assignment',
            role: 'AI News Editor',
            description: 'The AI editor evaluates each headline for newsworthiness, public interest, and reportability. It selects the angle, determines the appropriate depth, and assembles relevant context before writing begins.',
            tech: 'Groq LLaMA 3.3 70B',
            color: 'border-purple-500'
          },
          {
            step: '03',
            title: 'Investigative Writing',
            role: 'AI Senior Journalist',
            description: 'Modelled on NYT and Economist standards, the AI journalist writes a full 900-1200 word investigative piece. It includes a gripping lede, verified background, multiple perspectives, implications, and a strong close — never hallucinating facts.',
            tech: 'Groq LLaMA 3.3 70B — Temperature 0.6',
            color: 'border-green-500'
          },
          {
            step: '04',
            title: 'Bias & Credibility Analysis',
            role: 'AI Fact Checker',
            description: 'Every published article is independently analyzed for political bias, tone, and credibility. The AI fact checker rates the story on a left-right spectrum and flags any concerns — displayed transparently to readers.',
            tech: 'Groq LLaMA 3.3 70B — Temperature 0.3',
            color: 'border-yellow-500'
          },
          {
            step: '05',
            title: 'Daily Briefing',
            role: 'AI Managing Editor',
            description: 'At the end of each news cycle, the AI managing editor synthesizes the day\'s top stories into a concise briefing in the style of The Economist. This gives readers a complete picture of the day\'s most important events.',
            tech: 'Groq LLaMA 3.3 70B',
            color: 'border-orange-500'
          },
          {
            step: '06',
            title: 'Reader Q&A',
            role: 'AI Reporter on Demand',
            description: 'Readers can interrogate any story by asking follow-up questions. The AI reporter answers in real time, drawing on the full article context to provide deeper insight — like having a journalist on call.',
            tech: 'Groq LLaMA 3.3 70B — Contextual retrieval',
            color: 'border-red-500'
          },
        ].map((item, i) => (
          <div key={i} className={`border-l-4 ${item.color} pl-8 py-8 border-b border-[var(--rule)]`}>
            <div className="flex items-start gap-6">
              <span className="font-sans-dm text-4xl font-bold text-[var(--rule)] shrink-0">{item.step}</span>
              <div>
                <p className="category-pill mb-1">{item.role}</p>
                <h2 className="font-display text-2xl font-bold mb-3">{item.title}</h2>
                <p className="text-[var(--muted)] leading-relaxed mb-4">{item.description}</p>
                <div className="inline-block bg-[var(--ink)] text-[var(--paper)] font-sans-dm text-xs px-3 py-1 tracking-wider">
                  {item.tech}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Principles */}
      <div className="mt-16 pt-8 border-t-2 border-[var(--ink)]">
        <h2 className="font-display text-3xl font-bold mb-8">Editorial Principles</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'No hallucination policy', body: 'Every AI journalist is explicitly instructed never to fabricate facts. Where information is uncertain, it is flagged as such.' },
            { title: 'Full transparency', body: 'Every article is clearly labeled as AI-generated. Readers always know exactly what they are reading and how it was produced.' },
            { title: 'Zero human editorial bias', body: 'No human editor selects, shapes, or censors stories. The pipeline runs autonomously from signal detection to publication.' },
          ].map((p, i) => (
            <div key={i} className="border-t-2 border-[var(--ink)] pt-4">
              <h3 className="font-display text-lg font-bold mb-2">{p.title}</h3>
              <p className="text-sm text-[var(--muted)] leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}