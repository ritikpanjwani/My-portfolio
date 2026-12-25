import type { EducationItem } from '../types';

export const educationList: EducationItem[] = [
  {
    id: 'mca-vesit',
    degree: 'Master of Computer Applications (MCA)',
    institution: "Vivekanand Education Society's Institute of Technology (VESIT)",
    location: 'Mumbai, India',
    period: '2025 – 2027',
    currentStatus: '2nd Year',
    yearLabel: '2nd Year',
    cgpa: '9.28',
    description:
      'Pursuing postgraduate studies in Computer Applications with a focus on full-stack software engineering, database systems, algorithms, and applied AI.',
    highlights: [
      'Maintaining a 9.28 CGPA across core computer science and software engineering coursework.',
      'Runner-Up at Prakalp Pradarshanam 2026 (VESIT MCA Project Exhibition) for S-VISION.',
      'Built production-oriented full-stack and multimodal AI systems using Python, FastAPI, React, and PostgreSQL.',
    ],
  },
  {
    id: 'bca-raisoni',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'GH Raisoni University',
    location: 'Amravati, India',
    period: '2021 – 2024',
    currentStatus: 'Completed',
    description:
      'Built a strong undergraduate foundation in core computer science, programming languages, relational databases, and software development fundamentals.',
    highlights: [
      'Core foundation in Data Structures & Algorithms, Object-Oriented Programming, and DBMS.',
      'Hands-on relational database modeling, SQL querying, and web application development.',
      'Completed academic software projects following structured software engineering lifecycles.',
    ],
  },
];
