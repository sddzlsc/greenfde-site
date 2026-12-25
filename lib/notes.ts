export type Note = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  tag: string;
};

export const notes: Note[] = [
  {
    slug: "what-is-a-forward-deployed-engineer",
    title: "What is a forward-deployed engineer?",
    description:
      "A clear, jargon-free explanation of the forward-deployed engineer role — what FDEs do, what they are not, and how to tell a good one from a solutions architect in a hoodie.",
    date: "2026-12-25",
    readTime: "6 min read",
    tag: "Explainer",
  },
  {
    slug: "how-much-does-an-ai-agent-cost",
    title: "How much does an AI agent cost in 2026?",
    description:
      "A practical cost model for a production AI agent: discovery, build, integrations, evals, model usage, maintenance — and where the hidden costs hide.",
    date: "2026-12-25",
    readTime: "8 min read",
    tag: "Cost guide",
  },
  {
    slug: "forward-deployed-engineer-vs-ai-consultant",
    title: "FDE vs AI consultant vs automation agency",
    description:
      "Who actually builds the thing? A comparison of forward-deployed engineers, AI consultants, automation agencies and staff augmentation — and when each one makes sense.",
    date: "2026-12-25",
    readTime: "7 min read",
    tag: "Comparison",
  },
];

export function getNote(slug: string) {
  return notes.find((note) => note.slug === slug);
}
