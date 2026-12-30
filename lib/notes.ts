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
    title: "What is a forward-deployed engineer (FDE)?",
    description:
      "A clear, jargon-free explanation of the forward-deployed engineer role — day-to-day duties, what FDEs are not, and how to tell a good one from a solutions architect in a hoodie.",
    date: "2026-12-25",
    readTime: "7 min read",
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
    title: "AI consultant vs forward-deployed engineer (FDE)",
    description:
      "Who actually builds the thing? A comparison of AI consultants, forward-deployed engineers, automation agencies and staff augmentation — and when each one makes sense.",
    date: "2026-12-25",
    readTime: "7 min read",
    tag: "Comparison",
  },
];

export function getNote(slug: string) {
  return notes.find((note) => note.slug === slug);
}
