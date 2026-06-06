import { CaseStudy } from '@/types'

export const SEED_CASES: CaseStudy[] = [
  {
    id: '1',
    title: 'Redesign the airport check-in experience',
    description: 'A classic product design case that tests your ability to identify user pain points and design solutions end-to-end.',
    prompt: `You are a PM at a major airline. Your CEO has asked you to redesign the check-in experience. 
    
Passenger satisfaction scores for check-in have dropped from 72 to 58 (out of 100) over the past year. Walk me through how you'd approach this.

Clarifying questions you may ask:
- Which part of check-in: online, kiosk, or counter?
- What segments: business vs. economy?
- What's the root cause of the drop?

Framework: Use the CIRCLES method or Problem → Users → Solutions → Tradeoffs structure.`,
    framework: 'CIRCLES Method: Comprehend the situation → Identify customers → Report customer needs → Cut through prioritization → List solutions → Evaluate tradeoffs → Summarize',
    sample_answer: `1. Clarify: Focus on the full journey (online → kiosk → gate). Business travelers are priority — higher LTV, higher frustration tolerance threshold.

2. Pain points (by research): Long queues at counters (avg 22 min), confusing baggage drop flow, poor mobile boarding pass UX.

3. Solutions: 
   - Priority: Mobile check-in with real-time gate updates (high impact, medium effort)
   - Secondary: Smart kiosk routing — show estimated wait time per kiosk (low effort, high impact)
   - Later: Biometric boarding (high effort, high delight)

4. Metrics: Check-in time (target: <5 min), NPS at check-in touchpoint, counter agent load

5. Tradeoffs: Biometrics = privacy concerns. Kiosk investment = capex. Prioritize mobile-first.`,
    type: 'product-case',
    difficulty: 'medium',
    is_pro: false,
    created_at: '2024-01-01',
  },
  {
    id: '2',
    title: 'Tell me about a product you shipped that failed.',
    description: 'Behavioral question testing self-awareness, learning mindset, and how you handle failure.',
    prompt: `Walk me through a product or feature you built that didn't meet its goals. What happened, what did you learn, and what would you do differently?

This question tests:
- Ownership and accountability
- Learning and growth mindset
- Ability to reflect honestly
- How you course-correct

Use the STAR method: Situation → Task → Action → Result`,
    framework: 'STAR Method: Situation → Task → Action → Result',
    sample_answer: `Situation: At [Company], we launched a "smart notifications" feature that used ML to predict when users wanted to be notified. 

Task: I was leading the feature from spec to launch.

Action: We shipped to 100% of users without a staged rollout. We'd validated the model in testing but not in production.

Result: Opt-out rate jumped 18% in the first week. The model was triggering at wrong times for certain timezones. We rolled it back.

Learnings: 
1. Never skip staged rollouts, even for "safe" features
2. Validate production data distribution, not just test data
3. Define a rollback plan before every launch

What I'd do differently: 1% rollout, 48-hour monitoring window, timezone-segmented testing.`,
    type: 'behavioral',
    difficulty: 'easy',
    is_pro: false,
    created_at: '2024-01-02',
  },
  {
    id: '3',
    title: 'Estimate the market size for AI productivity tools in India',
    description: 'Market sizing estimation question testing your ability to build a bottom-up model.',
    prompt: `Your VC is asking you to size the opportunity for AI-powered productivity tools targeting knowledge workers in India.

Build a bottom-up estimate. Show your assumptions at each step.

Consider:
- Total addressable market (TAM)
- Serviceable addressable market (SAM)  
- Serviceable obtainable market (SOM)
- Pricing assumptions`,
    framework: 'TAM → SAM → SOM with bottom-up funnel',
    sample_answer: `India workforce: ~500M
Knowledge workers (IT, finance, media, consulting, startups): ~30M
Smartphone + laptop users in this segment: ~25M

TAM: 25M × $10/month × 12 = $3B/year

SAM (English-proficient, B2B software buyers): ~8M × $10 × 12 = $960M/year

SOM (realistic 3-year capture for a well-funded startup): 2% = ~$19M ARR

Sanity check: Notion India is reportedly ~$5M ARR. Zoho has a large base but at lower price points. $19M in year 3 is aggressive but defensible if enterprise-focused.

Key assumptions to challenge: willingness to pay (India market is price-sensitive), enterprise vs. PLG motion.`,
    type: 'estimation',
    difficulty: 'medium',
    is_pro: true,
    created_at: '2024-01-03',
  },
]

export const ADDITIONAL_CASES: CaseStudy[] = [
  {
    id: '4',
    title: 'Design a product for remote teams to stay connected',
    description: 'Post-pandemic, companies struggle with remote culture. Design a product that solves real isolation and collaboration pain points.',
    prompt: `You are a PM at a startup. Remote work has become the norm but teams report feeling disconnected. Your CEO wants to build a product that solves remote team connection — not another video call tool.

Define the problem space, target user, key pain points, and your product concept. Walk through your prioritization rationale.

Key constraints:
- Must be differentiated from Slack, Zoom, and MS Teams
- Target: 50–500 person companies
- Must be something teams would pay for`,
    framework: 'Jobs-to-be-Done → Problem → Solution → Differentiation → Metrics',
    sample_answer: `JTBD: Remote employees want to feel like they belong to a team, not just attend meetings.

Key insight: Slack solves communication. Zoom solves meetings. Nothing solves ambient presence — the feeling of working alongside others.

Solution: A "virtual office" with async status updates, spontaneous "water cooler" moments triggered by shared context (both working on similar docs), and weekly team rituals (shared Spotify sessions, async standup threads).

Differentiation: Not another chat tool. Focus on presence and culture, not task management.

Priority features: (1) Live presence map showing who's working on what, (2) Spontaneous connection triggers, (3) Team ritual templates.

Metrics: Weekly active teams, "connection moments" per user per week, retention at 90 days.`,
    type: 'product-case',
    difficulty: 'medium',
    is_pro: false,
    created_at: '2024-02-01',
  },
  {
    id: '5',
    title: 'How would you turn around a product with declining DAUs?',
    description: 'A strategy case testing your diagnostic thinking and ability to prioritize recovery actions under pressure.',
    prompt: `You're the PM for a B2C social app. DAU has dropped 22% over the past 3 months. The CEO is panicking. Your engineering team has 4 sprints before the board meeting.

Walk me through:
1. How you diagnose the problem
2. What data you look at first
3. Your hypothesis for the root cause
4. What you ship in the next 4 sprints
5. How you measure recovery

Assume: You have a data team, a 6-person eng team, and a designer.`,
    framework: 'Diagnose → Hypothesize → Prioritize → Measure',
    sample_answer: `Step 1 — Diagnose: Pull DAU by segment (new vs returning, platform, geography). Is the drop uniform or concentrated? Check funnel: acquisition → activation → retention → resurrection.

Step 2 — Data first: Retention curves by cohort. If new user retention fell, it's an onboarding/activation problem. If existing user retention fell, it's a core loop or competition problem.

Step 3 — Hypothesis: Most likely cause is core loop degradation (content quality dropped, algorithm changed, or a competitor pulled users away).

Step 4 — 4 sprints:
Sprint 1: Fix highest drop-off point in funnel (usually day 1→day 7 retention)
Sprint 2: Improve content discovery / feed relevance
Sprint 3: Re-engagement push notifications (lapsed users)
Sprint 4: Test new hook feature based on learnings

Step 5 — Measure: Day 7 retention rate (leading indicator), DAU trend week-over-week, resurrection rate.`,
    type: 'strategy',
    difficulty: 'hard',
    is_pro: true,
    created_at: '2024-02-05',
  },
  {
    id: '6',
    title: 'Walk me through how you would launch a new feature.',
    description: 'A process-oriented behavioral case that tests your end-to-end thinking from discovery to post-launch.',
    prompt: `Tell me about how you would take a feature from idea to launch. Walk me through your entire process — from how you validate the idea to how you measure success after launch.

You can use a real feature you've worked on or a hypothetical one. If hypothetical, pick something concrete — e.g. "adding a voice note feature to a messaging app."

The interviewer wants to understand:
- Your discovery process
- How you work with engineering and design
- Your definition of done
- How you handle unexpected problems`,
    framework: 'Discovery → Definition → Build → Launch → Learn',
    sample_answer: `Discovery: Start with the problem, not the solution. Talk to 5–10 users, look at support tickets, analyze drop-off data. Write a one-pager: problem, evidence, hypothesis.

Definition: Write a PRD with success metrics defined upfront. Get alignment from eng, design, data before any design starts. "Done" means: metrics are instrumented, edge cases are handled, rollback plan exists.

Build: Weekly syncs, not daily standups. Unblock engineers fast. I review design with users at wireframe stage, not after full build.

Launch: Staged rollout — 1% → 10% → 50% → 100%. Define go/no-go criteria before launch day. Have a comms plan (in-app, email, support docs).

Learn: 2-week post-launch review. Did we hit the metric? What surprised us? What's the follow-on hypothesis? Ship a v2 brief within 30 days.`,
    type: 'behavioral',
    difficulty: 'medium',
    is_pro: false,
    created_at: '2024-02-10',
  },
  {
    id: '7',
    title: 'Design an AI-powered feature for a legacy banking app',
    description: 'Product design case combining AI product thinking with real-world constraints like compliance, trust, and legacy tech.',
    prompt: `You are the PM at a traditional Indian bank (think SBI or HDFC). The bank wants to add AI-powered features to their mobile app to compete with fintech apps like Groww and Jupiter.

The CEO wants "something with AI" on the roadmap. Your job is to define what that should be.

Consider: regulatory constraints, user trust, technical feasibility, and what would actually drive retention.

What do you build? Walk through your full reasoning.`,
    framework: 'User needs → Regulatory constraints → AI opportunity → Build vs. partner → Metrics',
    sample_answer: `Start with user jobs: Why do people use their bank app? Pay bills, check balance, transfer money. Where is the pain? Confusing charges, no proactive advice, reactive support.

AI opportunity that passes compliance: (1) Spend analysis + categorization — no regulatory risk, high utility. (2) "Why did my balance drop?" natural language query on transactions. (3) Smart bill reminders based on spending patterns.

What NOT to build: AI investment advice (SEBI regulation), credit scoring explanations (RBI rules), anything that could be seen as solicitation.

Build vs. partner: Build the UX layer on top of existing transaction data. Partner with a licensed AI vendor for the NLP layer.

Success metrics: Feature adoption at 30 days, reduction in support tickets for "what's this charge?", app store rating improvement.`,
    type: 'product-case',
    difficulty: 'hard',
    is_pro: true,
    created_at: '2024-02-15',
  },
  {
    id: '8',
    title: 'Estimate: How many WhatsApp messages are sent in India per day?',
    description: 'Market sizing estimation with a uniquely Indian context — tests your bottom-up thinking and India-specific knowledge.',
    prompt: `Walk me through a bottom-up estimate of the number of WhatsApp messages sent in India every day.

Show your assumptions at every step. Arrive at a number, then sanity-check it.

Bonus: Break it down by message type (text, image, voice note, video).`,
    framework: 'Population funnel → Usage segmentation → Message frequency → Sanity check',
    sample_answer: `India population: 1.4B
Smartphone users: ~700M (50%)
WhatsApp users (highest penetration app in India): ~550M (79% of smartphone users)
Daily active users: ~70% = ~385M DAUs

Message frequency:
- Light users (30%): 5 messages/day → 57M users × 5 = 285M
- Medium users (50%): 20 messages/day → 192M users × 20 = 3.84B
- Heavy users (20%): 60 messages/day → 77M users × 60 = 4.62B

Total: ~8.7B messages/day

Sanity check: Meta reported ~100B messages/day globally across WhatsApp. India is ~40% of users and likely heavier users → ~40B seems high, ~10B is plausible. Adjust to ~10B.

Breakdown: Text ~50% (5B), Images ~25% (2.5B), Voice notes ~15% (1.5B), Video ~10% (1B).`,
    type: 'estimation',
    difficulty: 'medium',
    is_pro: false,
    created_at: '2024-02-20',
  },
]

export const ALL_CASES: CaseStudy[] = [...SEED_CASES, ...ADDITIONAL_CASES]
