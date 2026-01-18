export interface SocialLink {
  label: string;
  url: string;
  icon: string;
}

export interface ContactInfo {
  email: string;
  phone?: string;
  location?: string;
  twitter?: string;
  website?: string;
}

export interface Project {
  id: string;
  title: string;
  imageUrl: string;
  link: string;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface WorkExperience {
  id: string;
  startYear: number;
  endYear: number | null;
  position: string;
  company: string;
  description: string;
  accomplishments: string[];
  company_icon?: string;
  logo: string;
}

export interface Education {
  id: string;
  year: string;
  degree: string;
  institution: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  text: string;
  author: string;
  authorImage: string;
}
