export interface Program {
  id: string;
  title: string;
  ageGroup: string;
  description: string;
  focus: string[];
  schedule: string;
  badgeText?: string;
  featured?: boolean;
}

export interface Coach {
  id: string;
  name: string;
  role: string;
  experience: string;
  qualifications: string[];
  bio: string;
  image: string;
  specialization: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Training' | 'Matches' | 'Tournaments' | 'Events';
  image: string;
  date: string;
  caption: string;
}

export interface AcademyStat {
  id: string;
  value: string;
  label: string;
  description: string;
}
