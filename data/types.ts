export interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  features: string[];
  impact: string;
  github: string;
  demo: string | null;
}

export interface Education {
  id: number;
  degree: string;
  institution: string;
  duration: string;
  details: string;
}

export interface Social {
  name: string;
  url: string;
  icon: string;
}

export interface NavItem {
  name: string;
  href: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  subtitle: string;
  location: string;
  email: string;
  phone: string;
  bio: string;
}

export interface Stat {
  label: string;
  value: string;
}

export interface PortfolioData {
  personal: PersonalInfo;
  stats: Stat[];
  skills: Record<string, string[]>;
  projects: Project[];
  education: Education[];
  social: Social[];
  navigation: NavItem[];
}
