import type { SkillGroup } from "../types/data";

export const skillGroups: SkillGroup[] = [
  {
    title: "Linguagens",
    items: ["TypeScript", "JavaScript (ES6+)", "Kotlin", "Python"],
  },
  {
    title: "Frontend / Web",
    items: [
      "React.js",
      "HTML5",
      "CSS3",
      "Responsive Design",
      "REST APIs",
      "Redux.js",
      "Jest",
    ],
  },
  {
    title: "Mobile",
    items: ["Android SDK", "Kotlin", "Persistência local (AsyncStorage)"],
  },
  {
    title: "Backend & BaaS",
    items: [
      "Supabase",
      "PostgreSQL",
      "Row Level Security (RLS)",
      "Google Auth",
    ],
  },
  {
    title: "Ferramentas & Práticas",
    items: ["Git", "GitHub", "Componentização", "Clean Code"],
  },
];