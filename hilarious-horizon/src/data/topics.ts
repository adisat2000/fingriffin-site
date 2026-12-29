export const topics = {
  insurance: { name: 'Insurance', blurb: 'How much cover to buy, and what the policy really says.' },
  borrowing: { name: 'Loans and cards', blurb: 'What debt costs, and the cheapest way out of it.' },
  saving: { name: 'Saving and investing', blurb: 'Cash you can reach, and money left alone to grow.' },
  business: { name: 'Business and ESOPs', blurb: 'Cash flow, runway and wealth tied up in one company.' },
} as const;

export type TopicId = keyof typeof topics;
export const topicIds = Object.keys(topics) as [TopicId, ...TopicId[]];
