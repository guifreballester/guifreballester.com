export interface CaseStudy {
  slug: string;
  title: string;
  description: string;
  role: string;
  company: string;
  month: string;
  date?: string;
  tags: string[];
  featured?: boolean;
  image?: string;
  content: string;
}

export interface CaseStudyFrontmatter {
  title: string;
  description: string;
  role: string;
  company: string;
  month: string;
  date?: string;
  tags: string[];
  featured?: boolean;
  image?: string;
}

export interface WorkPosition {
  role: string;
  duration: string;
  description?: string;
  highlights?: string[];
  projects?: { title: string; href: string }[];
}

export type WorkExperience = {
  company: string;
  duration: string;
  link?: string;
  logo?: string;
} & (WorkPosition | { positions: WorkPosition[] });

export interface Education {
  degree: string;
  institution: string;
  duration: string;
}

export interface Skill {
  category: string;
  items: string[];
}
