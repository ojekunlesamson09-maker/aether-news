import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { title, description, source, type } = await req.json();

    let prompt = '';

    if (type === 'bias') {
      prompt = `Analyze this news headline for political bias and journalistic quality.
Headline: "${title}"
Source: ${source}

Respond in JSON format only:
{
  "bias": "Left" | "Center-Left" | "Center" | "Center-Right" | "Right",
  "biasScore": -2 to 2 (negative = left, positive = right),
  "credibility": "High" | "Medium" | "Low",
  "tone": "Neutral" | "Positive" | "Negative" | "Alarming",
  "summary": "One sentence explanation"
}`;
    } else if (type === 'digest') {
      prompt = `You are a senior editor at a world-class newsroom. 
Based on these headlines, write a compelling daily news digest (300-400 words) that summarizes the most important stories of the day.
Headlines: ${title}
Write in the style of The Economist briefing. Start with "Today's Briefing:" and cover the key themes.`;
    } else {
      prompt = `You are a senior investigative journalist at a world-class newsroom. Write with the depth of The New York Times, the clarity of The Economist, and the authority of Reuters.
Every article must include: a gripping lede, context and background, multiple angles, implications, and a strong closing.
Never hallucinate facts. Acknowledge uncertainty where it exists.

Write a full investigative news article (900-1200 words) about this headline.
Headline: ${title}
Summary: ${description || 'No summary available'}
Source: ${source}

Structure: headline, byline "By Aether AI Newsroom", strong opening paragraph, 4-6 body sections with subheadings (use ## for subheadings), and a closing paragraph.`;
    }

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [{ role: 'user', content: prompt }],
        temperature: type === 'bias' ? 0.3 : 0.6,
        max_tokens: type === 'bias' ? 200 : 2000,
      }),
    });

    const data = await response.json();
    const content = data.choices[0].message.content;

    if (type === 'bias') {
      const json = JSON.parse(content.replace(/```json|```/g, '').trim());
      return NextResponse.json(json);
    }

    return NextResponse.json({ content });
  } catch (error: any) {
    console.error('Groq error:', error?.message);
    return NextResponse.json({
      content: 'Error: ' + (error?.message || 'Unknown error')
    }, { status: 200 });
  }
}