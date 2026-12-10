export interface SkillCategory {
  title: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  { title: "Frontend", skills: ["HTML5", "CSS3", "JavaScript", "React", "TypeScript"] },
  { title: "Backend", skills: ["PHP", "Laravel", "ASP.NET", "C#"] },
  { title: "Databases", skills: ["MySQL"] },
  { title: "Development & Tools", skills: ["REST APIs", "Git", "GitHub", "API Integration", "Software Development Fundamentals"] },
  { title: "Additional Programming", skills: ["Java"] },
];
