import type { EducationItem } from '../types';

export const educationList: EducationItem[] = [
  {
    id: 'mca-vesit',
    degree: 'Master of Computer Applications (MCA)',
    institution: "Vivekananda Education Society's Institute of Technology (VESIT)",
    location: 'Mumbai, Maharashtra',
    period: '2025 – 2027',
    currentStatus: 'Currently Enrolled',
    description:
      'Pursuing advanced computer application studies with a focus on full-stack architecture, distributed systems, system design, and software engineering methodologies.',
    highlights: [
      'Advanced coursework in algorithms, enterprise application development, and software architecture.',
      'Active focus on full-stack engineering with modern React and asynchronous Python backends.',
      'Collaborative development, code review practices, and engineering problem-solving.',
    ],
  },
  {
    id: 'bca-raisoni',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'G H Raisoni University',
    location: 'Amravati, Maharashtra',
    period: '2021 – 2024',
    currentStatus: 'Completed',
    description:
      'Built a solid undergraduate foundation in core computer science, programming languages, relational databases, and the software development lifecycle.',
    highlights: [
      'Core foundation in C++, Java, Python, and Object-Oriented Software Principles.',
      'Extensive hands-on database modeling, SQL querying, and relational normalization.',
      'Academic project development applying software engineering lifecycle fundamentals.',
    ],
  },
];
