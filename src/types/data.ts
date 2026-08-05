export type SkillGroup = {
  title: string;
  items: string[];
};

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  tech?: string[];
};

export type Project = {
  name: string;
  description: string;
  tech: string[];
  link?: string;
  linkLabel?: string;
  status?: string;
  badge?: string;
};

export type EducationItem = {
  institution: string;
  course: string;
  period: string;
};