// Type definitions for TGS landing page data

export interface NavItem {
  label: string;
  href: string;
  items?: NavItem[];
}

export interface HeroSection {
  id: string;
  theme: 'black' | 'bright' | 'white';
  background?: {
    type: 'image' | 'color';
    src?: string;
    overlay?: boolean;
  };
  content: {
    heading: {
      level: 'h1' | 'h2' | 'h3';
      text: string;
    };
    description?: string;
    button?: {
      text: string;
      href: string;
    };
  };
}

export interface TextSection {
  id: string;
  heading: string;
  body: string;
  hasUnderline?: boolean;
  hasDivider?: boolean;
}

export interface ProgramCard {
  id: string;
  title: string;
  description: string;
  image: {
    src: string;
    alt: string;
    aspectRatio: '1:1' | '3:4' | '16:9';
  };
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export interface Accreditation {
  name: string;
  logo: string;
  description: string;
}

export interface InstagramPost {
  id: string;
  embedUrl?: string;
  imageUrl?: string;
  alt: string;
}

export interface SocialLink {
  platform: 'instagram' | 'linkedin' | 'facebook';
  url: string;
  icon: string;
}
