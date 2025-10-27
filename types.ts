
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  path: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  socials?: {
    linkedin?: string;
    portfolio?: string;
  };
}

export enum ProjectCategory {
  WEBSITE = "Website Development",
  UI_DESIGN = "UI Design",
  KDP = "Amazon KDP",
  COVER_DESIGN = "Book Cover Design"
}

export interface Project {
  id: number;
  title: string;
  category: ProjectCategory;
  imageUrl: string;
  description: string;
  client?: string;
  industry?: string;
  challenge?: string;
  solution?: string;
  technologies?: string;
  liveUrl?: string;
}

export interface FAQ {
  question: string;
  answer: string;
  category: 'General' | 'WordPress' | 'UI Design' | 'KDP' | 'Book Cover';
}

export interface Testimonial {
  quote: string;
  name: string;
  company: string;
  imageUrl: string;
  service: string;
}
