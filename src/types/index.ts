export interface Project {
  id: string;
  slug: string;
  number: string;
  title: string;
  category: string;
  tagline: string;
  status: 'In Progress' | 'Experimental' | 'Active Exploration';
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
  plannedMilestones: string[];
  engineeringChallenges: string[];
  lessonsLearned: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    type: 'Core / Applied' | 'Learning / Exploring';
    note?: string;
  }[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  currentStatus?: string;
  description: string;
  highlights: string[];
}
