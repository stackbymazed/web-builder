export type SectionType = 
  | 'hero' 
  | 'features' 
  | 'about' 
  | 'services' 
  | 'testimonials' 
  | 'pricing' 
  | 'cta' 
  | 'footer' 
  | 'header'
  | 'contact';

export interface Section {
  id: string;
  type: SectionType;
  title?: string;
  subtitle?: string;
  description?: string;
  content?: string;
  items?: any[];
  image?: string;
  buttonText?: string;
  buttonLink?: string;
}

export interface Page {
  id: string;
  name: string;
  sections: Section[];
}

export interface WebsiteData {
  projectName: string;
  pages: Page[];
}
