export interface ExperienceItem {
  role: string;
  org: string;
  orgAr?: string; // Arabic name, shown in parentheses
  kind: "Training" | "Freelance";
  period?: string;
  location?: string;
  summary: string;
  tech?: string[];
  highlights?: string[];
}

export const experiences: ExperienceItem[] = [
  {
    role: "Full-Stack Development Training",
    org: "Student Empowerment and Entrepreneurship Center",
    orgAr: "مركز التمكين والريادة الطلابي",
    kind: "Training",
    period: "3 months",
    summary:
      "A three-month full-stack development training built around ASP.NET for the back end and React for the front end.",
    tech: ["ASP.NET", "C#", "React"],
    highlights: [
      "Built the server side of web applications with ASP.NET and C#.",
      "Built user interfaces with React.",
      "Worked on both frontend and backend development in one training program.",
    ],
  },
  {
    role: "Full-Stack Developer",
    org: "Freelance, self-employed",
    kind: "Freelance",
    period: "Sep 2024 - Present",
    location: "Remote",
    summary: "Building web applications and back-end systems with PHP, Laravel, React and MySQL.",
    highlights: [
      "Built Laravel back ends and REST APIs with authentication, roles, permissions and request validation.",
      "Designed MySQL databases with Eloquent relationships, transactions and data-integrity checks.",
      "Created React interfaces that consume those APIs.",
      "Tested APIs with Postman and used Git and GitHub for version control.",
    ],
  },
];
