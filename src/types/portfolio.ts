import type { StaticImageData } from 'next/image';
import type { IconType } from 'react-icons';

export interface ResponsiveImageVariants {
  [width: number]: string | StaticImageData;
}

export interface ProjectImageData {
  webp: ResponsiveImageVariants;
  avif: ResponsiveImageVariants;
}

export interface Project {
  id: number | string;
  title: string;
  category: string;
  image: ProjectImageData;
  description: string;
  link: string;
}

export interface PracticeProject {
  id: string;
  title: string;
  image: {
    fallback: string | StaticImageData;
    avif?: ResponsiveImageVariants;
    webp?: ResponsiveImageVariants;
  };
  link: string;
}

export interface TechStackItem {
  name: string;
  Icon?: IconType;
  src?: string | StaticImageData;
  color: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialItem {
  label: string;
  href: string;
  icon: string;
}
