export interface ProjectScreenshot {
  caption: string;
  src: string;
}

export interface Project {
  id: string;
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  duration: string;
  tagline: string;
  status: 'Live Beta' | 'Completed' | 'In Progress';
  summary: string;
  problem: string;
  intendedUsers: string;
  engineeringApproach: string;
  architectureDetails: {
    layer: string;
    description: string;
  }[];
  verifiedStack: {
    name: string;
    role: string;
  }[];
  implementedFeatures: string[];
  engineeringChallenges: string[];
  lessonsLearned: string[];
  plannedMilestones?: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  screenshots?: ProjectScreenshot[];
  screenshotsNote?: string;
}

export interface SkillItem {
  name: string;
  projects?: ('CoRoomies' | 'S-VISION')[];
  note?: string;
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: SkillItem[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  currentStatus?: string;
  yearLabel?: string;
  cgpa?: string;
  description: string;
  highlights: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  event: string;
  institution: string;
  project: string;
  date: string;
  description: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  badge?: string;
  description: string;
}
