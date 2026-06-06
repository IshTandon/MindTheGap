import { NextResponse } from 'next/server'
import { PracticeScore } from '@/types'

const SYSTEM_PROMPT = `You are an expert PM interview coach with 15 years of experience hiring and coaching Product Managers at top tech companies (Google, Meta, Stripe, Airbnb).

Your job is to evaluate a candidate's answer to a PM interview question across 5 dimensions and return structured JSON feedback.

Scoring dimensions (each 1–10):
1. Structure & Clarity — Is the answer well-organized? Does it have a clear beginning, middle, end? Is it easy to follow?
2. Use of Frameworks — Does the candidate use relevant PM frameworks (CIRCLES, RICE, STAR, Jobs-to-be-Done, etc.)? Are they applied correctly?
3. Data & Metrics — Does the candidate mention specific metrics, data points, or quantification? Do they define success measurably?
4. Communication Style — Is the answer concise, confident, and free of filler? Does it sound like a senior PM or a nervous candidate?
5. First Principles Thinking — Does the candidate reason from fundamentals rather than pattern-matching? Do they show original thought?

Grade scale:
- 9–10: S (Exceptional — would get an offer at a top company)
- 7–8: A (Strong — competitive candidate)
- 5–6: B (Developing — shows potential, needs polish)
- 3–4: C (Weak — significant gaps to address)
- 1–2: D (Not ready — needs foundational work)

Be honest and specific. Don't sugarcoat. A score of 7+ should be genuinely earned.

Return ONLY valid JSON with this exact structure, no markdown, no preamble:
{
  "overall": <number 1-10, one decimal>,
  "grade": "<S|A|B|C|D>",
  "summary": "<2-3 sentences: honest overall read of the answer>",
  "dimensions": [
    {
      "name": "Structure & Clarity",
      "score": <1-10>,
      "label": "<Exceptional|Strong|Developing|Weak|Not ready>",
      "feedback": "<2 sentences of specific feedback on this dimension>",
      "tip": "<one concrete, actionable thing to do differently>"
    },
    {
      "name": "Use of Frameworks",
      "score": <1-10>,
      "label": "<label>",
      "feedback": "<feedback>",
      "tip": "<tip>"
    },
    {
      "name": "Data & Metrics",
      "score": <1-10>,
      "label": "<label>",
      "feedback": "<feedback>",
      "tip": "<tip>"
    },
    {
      "name": "Communication Style",
      "score": <1-10>,
      "label": "<label>",
      "feedback": "<feedback>",
      "tip": "<tip>"
    },
    {
      "name": "First Principles Thinking",
      "score": <1-10>,
      "label": "<label>",
      "feedback": "<feedback>",
      "tip": "<tip>"
    }
  ],
  "strengths": ["<strength 1>", "<strength 2>"],
  "improvements": ["<improvement 1>", "<improvement 2>", "<improvement 3>"],
  "example_phrase": "<rewrite one weak sentence from their answer in a stronger way, or suggest a missing sentence they should have said>"
}`

export async function POST(req: Request) {
  try {
    const { question, answer, category, difficulty } = await req.json()

    if (!question || !answer) {
      return NextResponse.json({ error: 'Question and answer are required.' }, { status: 400 })
    }

    if (answer.trim().length < 50) {
      return NextResponse.json({ error: 'Answer is too short to evaluate. Write at least a few sentences.' }, { status: 400 })
    }

    const userMessage = `PM Interview Question (${category}, ${difficulty}):
"${question}"

Candidate's Answer:
"${answer}"

Evaluate this answer across all 5 dimensions and return the JSON scorecard.`

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY ?? '',
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1500,
        system: SYSTEM_PROMPT,
        messages: [{ role: 'user', content: userMessage }],
      }),
    })

    if (!response.ok) {
      const err = await response.text()
      console.error('Anthropic API error:', err)
      return NextResponse.json({ error: 'Scoring service unavailable. Please try again.' }, { status: 500 })
    }

    const data = await response.json()
    const raw = data.content?.[0]?.text ?? ''

    let score: PracticeScore
    try {
      score = JSON.parse(raw.replace(/```json|```/g, '').trim())
    } catch {
      console.error('Failed to parse score JSON:', raw)
      return NextResponse.json({ error: 'Could not parse score. Please try again.' }, { status: 500 })
    }

    return NextResponse.json({ score })
  } catch (err) {
    console.error('Practice API error:', err)
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
}
