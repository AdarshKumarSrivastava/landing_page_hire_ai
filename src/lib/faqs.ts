export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    question: "How does HireFlow AI match candidates with opportunities?",
    answer:
      "HireFlow moves beyond simple keyword matching. Our AI models analyze contextual career trajectories, skill depth, culture alignment, and authentic career aspirations to build high-confidence resonance scores between ambitious talent and top-tier teams.",
  },
  {
    question: "Is candidate data kept confidential and secure?",
    answer:
      "Yes. HireFlow operates with privacy-by-design protocols. Your complete profile and contact information remain private until you explicitly opt in to an introduction or role opportunity.",
  },
  {
    question: "How does HireFlow integrate with existing Applicant Tracking Systems (ATS)?",
    answer:
      "HireFlow offers turnkey two-way synchronization with leading ATS platforms including Greenhouse, Lever, Ashby, and Workday. Pipeline movements, candidate notes, and status updates sync automatically without manual data entry.",
  },
  {
    question: "What distinguishes HireFlow from traditional job boards?",
    answer:
      "Traditional job boards generate high application volumes with low relevance. HireFlow provides precision signal matching, replacing noisy application queues with pre-qualified introductions tailored to both candidate career goals and team needs.",
  },
  {
    question: "Can hiring teams configure bespoke evaluation criteria?",
    answer:
      "Absolutely. Talent leaders and engineering managers can define role rubrics, weighting technical proficiency, leadership capabilities, work preferences, and domain expertise to tailor the matching engine to their organization's standards.",
  },
];
