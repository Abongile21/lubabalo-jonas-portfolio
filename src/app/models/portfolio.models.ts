export interface Profile {
  name: string;
  brand: string;
  headline: string;
  location: string;
  linkedIn: string;
  email?: string;
  github?: string;
  cvUrl?: string;
  profilePhotoUrl?: string;
}

export interface Experience {
  role: string;
  organisation: string;
  period: string;
  details: string[];
}

export interface Certification {
  name: string;
  date: string;
  verifyUrl?: string;
}

export interface Volunteering {
  organisation: string;
  period: string;
  contribution?: string;
}

export interface ProjectPlaceholder {
  name: string;
  description: string;
  url?: string;
}

export interface PortfolioData {
  profile: Profile;
  about: string;
  skillGroups: { title: string; items: string[] }[];
  experience: Experience[];
  certifications: Certification[];
  simulations: { provider: string; date: string; name: string }[];
  volunteering: Volunteering[];
  blogTopics: string[];
  projects: ProjectPlaceholder[];
  education: string;
}
