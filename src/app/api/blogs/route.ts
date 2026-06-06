import { NextResponse } from 'next/server'

// Static curated blogs - in production, augment with RSS parsing
const STATIC_BLOGS = [
  {
    id: '1',
    title: "What is AI inference?",
    summary: "A deep dive into AI inference — how trained models make predictions, the compute involved, and why it matters for product builders.",
    url: "https://www.ibm.com/think/topics/ai-inference",
    source: "ibm",
    source_label: "IBM Think",
    published_at: "2024-03-10",
    tags: ["AI", "Infrastructure", "ML"],
  },
  {
    id: '2',
    title: "How great PMs prioritize",
    summary: "A breakdown of prioritization frameworks — RICE, ICE, MoSCoW — and how top PMs at Google, Meta, and Stripe actually make these calls.",
    url: "https://www.lennysnewsletter.com",
    source: "lenny",
    source_label: "Lenny's Newsletter",
    published_at: "2024-02-28",
    tags: ["Prioritization", "Strategy", "Frameworks"],
  },
  {
    id: '3',
    title: "The metrics that matter: a PM's guide",
    summary: "Which metrics should PMs own? Lenny breaks down the difference between input and output metrics and how to instrument your product.",
    url: "https://www.lennysnewsletter.com",
    source: "lenny",
    source_label: "Lenny's Newsletter",
    published_at: "2024-02-14",
    tags: ["Metrics", "Analytics", "Growth"],
  },
  {
    id: '4',
    title: "What is generative AI?",
    summary: "IBM's primer on generative AI — foundational concepts, how large language models work, and the business implications for product teams.",
    url: "https://www.ibm.com/think/topics/generative-ai",
    source: "ibm",
    source_label: "IBM Think",
    published_at: "2024-01-22",
    tags: ["Generative AI", "LLM", "Product"],
  },
  {
    id: '5',
    title: "How to run a great product review",
    summary: "What separates a great product review from a status update? Lenny shares the formats used at top companies to make fast, high-quality decisions.",
    url: "https://www.lennysnewsletter.com",
    source: "lenny",
    source_label: "Lenny's Newsletter",
    published_at: "2024-01-08",
    tags: ["Process", "Leadership", "Decision Making"],
  },
  {
    id: '6',
    title: "What is machine learning?",
    summary: "IBM's explainer on machine learning — supervised, unsupervised, reinforcement learning — written for practitioners building AI-powered products.",
    url: "https://www.ibm.com/think/topics/machine-learning",
    source: "ibm",
    source_label: "IBM Think",
    published_at: "2023-12-15",
    tags: ["Machine Learning", "AI", "Technical"],
  },
]

export async function GET() {
  // In production: fetch IBM RSS + Lenny RSS, merge, deduplicate, cache
  return NextResponse.json({ blogs: STATIC_BLOGS })
}
