import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { title, description, source } = await req.json();

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [{
          role: 'system',
          content: `You are a senior investigative journalist at a world-class newsroom. Write with the depth of The New York Times, the clarity of The Economist, and the authority of Reuters. Every article must include: a gripping lede, context and background, multiple angles, implications, and a strong closing. Never hallucinate facts. Byline is always "By Aether AI Newsroom".`
        }, {
          role: 'user',
          content: `Write a full investigative news article (900-1200 words) about this headline.

Headline: ${title}
Summary: ${description || 'No summary available'}
Source: ${source}

Structure: headline, byline, strong opening paragraph, 4-6 body sections with subheadings (use ## for subheadings), and a closing paragraph.`
        }],
        temperature: 0.6,
        max_tokens: 2000,
      }),
    });

    const data = await response.json();
    return NextResponse.json({
      content: data.choices[0].message.content,
    });
  } catch (error: any) {
    console.error('Groq error:', error?.message);
    return NextResponse.json({
      content: 'Error generating article: ' + (error?.message || 'Unknown error')
    }, { status: 200 });
  }
}