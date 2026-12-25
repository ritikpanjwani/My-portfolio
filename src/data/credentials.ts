import type { AchievementItem, CertificationItem } from '../types';

export const achievements: AchievementItem[] = [
  {
    id: 'prakalp-pradarshanam-2026',
    title: 'Runner-Up — Prakalp Pradarshanam 2026',
    event: 'VESIT MCA Project Exhibition',
    institution: "Vivekanand Education Society's Institute of Technology (VESIT)",
    project: 'S-VISION',
    date: 'October 2026',
    description:
      'Recognized for engineering S-VISION, a voice-first multimodal AI desktop assistant for visually impaired users featuring Gemini Live WebSocket streaming, agentic tools, and human-in-the-loop safety safeguards.',
  },
];

export const certifications: CertificationItem[] = [
  {
    id: 'nptel-python',
    title: 'The Joy of Computing using Python',
    issuer: 'NPTEL · IIT Madras',
    badge: 'Elite',
    description:
      'Completed IIT Madras NPTEL coursework covering Python programming fundamentals, algorithmic thinking, and problem-solving.',
  },
  {
    id: 'aws-ml-foundations',
    title: 'AWS Academy Graduate: Machine Learning Foundations',
    issuer: 'AWS Academy',
    badge: 'Graduate',
    description:
      'Completed AWS Academy training on core machine learning concepts, data preparation, model evaluation, and cloud ML workflows.',
  },
];
