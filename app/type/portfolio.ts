export interface PersonalInfo {
  name: string;
  title: string;
  location: {
    city: string;
    country: string;
  };
  website: string;
  email: string;
  avatar: string;
  bio: string;
  skills: string;
  address: string;
  phone: string;
  social: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
  current: boolean;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startYear: string;
  endYear: string;
  location: string;
  details: string;
}

export interface SocialLink {
  platform: string;
  username: string;
  url: string;
}