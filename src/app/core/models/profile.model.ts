export interface Profile {
  firstName: string;
  lastName: string;
  headline: string;
  role: string;
  company: string;
  tagline: string;
  location: string;
  address: string;
  addressUrl: string;
  yearsLabel: string;
  yearsCaption: string;
  intro: string;
  email: string;
  phone: string;
  links: readonly ProfileLink[];
}

export interface ProfileLink {
  label: string;
  url: string;
}

export interface Highlight {
  value: string;
  label: string;
  context: string;
}

export interface SkillTrack {
  name: string;
  years: number;
  companies: string;
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  logo: string;
  responsibilities: readonly Responsibility[];
  achievements: readonly string[];
}

/** Un bloc de responsabilite LinkedIn. `title` est vide quand la source
 *  n'en donne pas et que le contenu se lit comme une simple puce. */
export interface Responsibility {
  title: string;
  text: string;
}

export interface ToolFamily {
  title: string;
  tools: readonly string[];
}

export interface Education {
  degree: string;
  school: string;
  period: string;
  mention: string;
  logo: string;
}

export interface Certification {
  name: string;
  issuer: string;
  icon: CertificationIcon;
}

export type CertificationIcon = 'anchor' | 'computer' | 'horse';

export interface Language {
  name: string;
  level: string;
  detail: string;
  ratio: number;
}

export interface Certificate {
  position: string;
  company: string;
  period: string;
  issued: string;
  pages: number;
  file: string;
  qualities: readonly string[];
  signatories: readonly Signatory[];
}

export interface Signatory {
  name: string;
  role: string;
}

export interface Hobby {
  title: string;
  quote: string;
  icon: HobbyIcon;
}

export type HobbyIcon = 'dumbbell' | 'plane' | 'paw' | 'chef';

export interface Chapter {
  id: string;
  index: string;
  title: string;
}
