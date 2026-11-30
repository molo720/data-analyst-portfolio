export const profile = {
  name: "Mololuwa Ajiteru",
  shortName: "Molo",
  title: "Data Analyst",
  level: "Entry level",
  location: "Remote",
  email: "ajiterumololuwa@gmail.com",
  github: "https://github.com/molo720",
  githubHandle: "molo720",
  value:
    "I turn messy feedback, tickets, and spreadsheets into plain-language findings.",
  languages: ["English", "Yoruba", "Nigerian Pidgin"],
  /**
   * Replace YOUR_FORMSPREE_FORM_ID with the id from your Formspree form.
   * The form posts to https://formspree.io/f/<this id>.
   */
  formspreeId: "YOUR_FORMSPREE_FORM_ID",
} as const;

export const skillStrip = [
  "Python",
  "pandas",
  "NLP",
  "Excel",
  "Power BI",
  "GitHub",
  "Customer support",
] as const;

export const skillGroups = [
  {
    category: "Data Analysis",
    items: [
      "Data cleaning",
      "Exploratory analysis",
      "Sentiment analysis",
      "Summarizing findings in plain language",
    ],
  },
  {
    category: "Programming",
    items: [
      "Python",
      "pandas",
      "Natural language processing",
      "Deep learning (final-year project)",
    ],
  },
  {
    category: "Tools",
    items: ["Excel", "Power BI", "Git and GitHub"],
  },
  {
    category: "Soft Skills",
    items: [
      "Written communication",
      "Customer support",
      "Virtual assistance",
      "Remote work with US-based clients",
    ],
  },
] as const;

export const education = {
  school: "Federal University Oye-Ekiti",
  degree: "B.Sc. Computer Science",
  focus: "Focus on data analytics",
  project:
    "Final-year project in NLP and sentiment analysis (AI-Based Lecturer Evaluation System).",
};

export const experience = {
  role: "Customer support and virtual assistant",
  where: "Remote, US-based clients",
  time: "Over 2 years",
  points: [
    "Answered customer questions in writing and kept follow-ups from slipping.",
    "Supported day-to-day tasks as a virtual assistant for clients in the US.",
    "Learned to be precise: write down what happened, and do not guess the rest.",
  ],
};
