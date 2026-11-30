export type Project = {
  slug: string;
  title: string;
  problem: string;
  tools: string[];
  findings: string[];
  /** Full https URL, or "" until you have a public repo. */
  githubUrl: string;
  /** Full https URL, or "" until a live demo exists. */
  demoUrl: string;
  status: "ready" | "coming-soon";
};

/**
 * Add a project by copying an object into this array.
 * Leave githubUrl or demoUrl as "" to hide that link.
 * Do not invent metrics — write "[add result]" until you have a real number.
 */
export const projects: Project[] = [
  {
    slug: "lecturer-evaluation",
    title: "AI-Based Lecturer Evaluation System",
    problem:
      "Student comments about lecturers are hard to review one by one, so overall sentiment stays buried in free text.",
    tools: ["Python", "NLP", "Deep learning"],
    findings: [
      "Final-year project: read student feedback with natural language processing and a deep learning model.",
      "The aim was to group comments by sentiment so a department could scan mood without opening every response.",
      "Measured result: [add result].",
    ],
    githubUrl: "",
    demoUrl: "",
    status: "ready",
  },
  {
    slug: "campus-lost-and-found",
    title: "Campus Lost and Found System",
    problem:
      "Lost items on campus were reported informally, so owners and the people who found them rarely connected.",
    tools: ["Web application"],
    findings: [
      "A campus web app for reporting a lost or found item and looking through what other people posted.",
      "The point was one place to file an item, instead of scattered chats and notices.",
      "Usage result: [add result].",
    ],
    githubUrl: "",
    demoUrl: "",
    status: "ready",
  },
  {
    slug: "sales-dashboard",
    title: "Sales Dashboard",
    problem:
      "Sales numbers sitting in a spreadsheet are hard to scan for a simple trend.",
    tools: ["Excel", "Power BI"],
    findings: [
      "Coming soon. A dashboard for tracking sales over time is planned, not built yet.",
      "Once the workbook or report exists, the headline number will be [add result].",
    ],
    githubUrl: "",
    demoUrl: "",
    status: "coming-soon",
  },
  {
    slug: "ticket-analysis",
    title: "Customer Support Ticket Analysis",
    problem:
      "Support tickets pile up as text, so repeating issues are easy to miss.",
    tools: ["Python", "pandas"],
    findings: [
      "Coming soon. Planned analysis of support tickets with Python and pandas. Not started as a finished study.",
      "The write-up will name the most common themes and [add result] when a dataset is in place.",
    ],
    githubUrl: "",
    demoUrl: "",
    status: "coming-soon",
  },
];
