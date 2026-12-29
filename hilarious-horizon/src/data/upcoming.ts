export interface UpcomingEssay {
  number: string;
  title: string;
  category: 'Investing' | 'Entrepreneurship' | 'Decision-Making' | 'Lessons';
  status: 'Draft in progress' | 'Outline ready' | 'Upcoming';
  summary: string;
  draftFile?: string;
}

export const upcomingEssays: UpcomingEssay[] = [
  {
    number: '01',
    title: 'The Biggest Financial Lesson I Learned After 20 Years Of Managing Money',
    category: 'Lessons',
    status: 'Draft in progress',
    summary:
      'Reflections distilled across two decades of compounding, capital allocation, and patience — separating what truly moves long-term outcomes from daily market noise.',
    draftFile: 'drafts/2026-06-12-biggest-financial-lesson.md',
  },
  {
    number: '02',
    title: 'Why Asset Allocation Matters More Than Fund Selection',
    category: 'Investing',
    status: 'Outline ready',
    summary:
      'A practical look at why the structural mix of capital shapes risk, temperament, and endurance far more than picking the top-ranked fund of the moment.',
  },
  {
    number: '03',
    title: "The Biggest Money Mistakes I've Made",
    category: 'Lessons',
    status: 'Upcoming',
    summary:
      'An honest post-mortem on misjudgments, timing errors, and opportunity costs — and the guardrails put in place so the same lessons do not have to be paid for twice.',
  },
  {
    number: '04',
    title: 'How I Make Large Financial Decisions',
    category: 'Decision-Making',
    status: 'Upcoming',
    summary:
      'The mental checklist used before committing significant capital: downside framing, reversibility, liquidity buffers, and stress-testing assumptions before acting.',
  },
];

export const editorialFramework = [
  {
    step: '01',
    name: 'Observation',
    description:
      'A real pattern, tension, or question noticed in markets, businesses, or everyday financial life.',
  },
  {
    step: '02',
    name: 'Personal Experience',
    description:
      'First-hand context from managing capital, building ventures, or working through trade-offs.',
  },
  {
    step: '03',
    name: 'Analysis',
    description:
      'Breaking down why it happened — separating skill, structure, incentives, and plain luck.',
  },
  {
    step: '04',
    name: 'Framework',
    description:
      'A durable mental model or lens that holds up across cycles, not just in one market climate.',
  },
  {
    step: '05',
    name: 'Actionable Takeaway',
    description:
      'A clear, grounded principle readers can immediately apply to their own decisions.',
  },
];

export const audienceList = [
  {
    label: 'Professionals',
    note: 'Building durable personal wealth alongside demanding careers.',
  },
  {
    label: 'Entrepreneurs',
    note: 'Navigating capital allocation between business growth and personal security.',
  },
  {
    label: 'Investors',
    note: 'Prioritizing sound process, temperament, and long-term compounding.',
  },
  {
    label: 'ESOP Holders',
    note: 'Thinking carefully about concentration risk, liquidity, and timing.',
  },
  {
    label: 'SME Owners',
    note: 'Managing cash flow, balance-sheet resilience, and reinvestment decisions.',
  },
];
