export interface ResumeData {
  personalInfo: {
    fullName: string;
    location: string;
    phone: string;
    email: string;
    linkedin: string;
    portfolio: string;
    customFields: {
      id: string;
      icon: string;
      value: string;
      link?: string;
    }[];
    headerAlign?: 'left' | 'center' | 'right';
  };
  summary: string[];
  coursework: string[];
  experience: {
    id: string;
    company: string;
    role: string;
    startDate: string;
    endDate: string;
    description: string[];
  }[];
  projects: {
    id: string;
    title: string;
    technologies: string;
    startDate: string;
    endDate: string;
    description: string[];
    link?: string;
  }[];
  skills: {
    category: string;
    items: string;
  }[];
  education: {
    id: string;
    institution: string;
    degree: string;
    startDate: string;
    endDate: string;
    location: string;
    gpa?: string;
  }[];
  certifications: string[];
  sectionOrder: string[];
  sectionTitles: {
    [key: string]: string;
  };
  sectionSettings: {
    [key: string]: {
      showBulletPoints: boolean;
      isVisible?: boolean;
    };
  };
  customSections: {
    id: string;
    title: string;
    items: string[];
  }[];
  font: string;
  fontSizes: {
    name: number;
    headings: number;
    subheadings: number;
    body: number;
  };
  spacing: {
    section: number;
    item: number;
    titleBottom: number;
    bullet: number;
    headerBottom?: number;
    nameBottom?: number;
    contactGap?: number;
  };
  enableBackgroundGraphics: boolean;
}
