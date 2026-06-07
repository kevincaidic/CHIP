export interface Project {
  id: string;
  title: string;
  client: string;
  year: string;
  category: string;
  image: string;
  overview: string;
  problem: string;
  solution: string;
  process: {
    phase: string;
    description: string;
    details: string[];
  }[];
  outcomes: {
    metric: string;
    label: string;
    description: string;
  }[];
  tools: string[];
}

export interface SkillCategory {
  id: string;
  categoryName: string;
  items: {
    name: string;
    level: number; // Percentage, 0-100
    description: string;
    tools?: string[];
  }[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  type: "Full-time" | "Freelance" | "Internship";
  responsibilities: string[];
  achievements: string[];
  logoText: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  verificationBadge: string;
  credentialId: string;
  link: string;
  colorClass: string;
  image?: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  rating: number; // 1-5
  feedback: string;
  projectContext: string;
}
