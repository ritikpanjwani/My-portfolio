import type { SkillCategory } from '../types';

export const skillCategories: SkillCategory[] = [
  {
    title: 'Languages',
    description: 'Core programming and query languages used across backend services, UI logic, and data modeling.',
    skills: [
      { name: 'Python', projects: ['CoRoomies', 'S-VISION'] },
      { name: 'JavaScript (ES6+)', projects: ['CoRoomies'] },
      { name: 'SQL', projects: ['CoRoomies'] },
    ],
  },
  {
    title: 'Core Computer Science',
    description: 'Theoretical and systems foundations applied to matching algorithms, APIs, and relational schemas.',
    skills: [
      { name: 'Data Structures & Algorithms', projects: ['CoRoomies'] },
      { name: 'Object-Oriented Programming', projects: ['CoRoomies', 'S-VISION'] },
      { name: 'DBMS', projects: ['CoRoomies'] },
    ],
  },
  {
    title: 'Frontend',
    description: 'Responsive, component-driven web interfaces with utility-first and standards-based styling.',
    skills: [
      { name: 'React', projects: ['CoRoomies'] },
      { name: 'Tailwind CSS', projects: ['CoRoomies'] },
      { name: 'HTML5', projects: ['CoRoomies'] },
      { name: 'CSS3', projects: ['CoRoomies'] },
    ],
  },
  {
    title: 'Backend',
    description: 'Asynchronous Python web services, RESTful endpoints, and hardened authentication flows.',
    skills: [
      { name: 'FastAPI', projects: ['CoRoomies', 'S-VISION'] },
      { name: 'REST APIs', projects: ['CoRoomies', 'S-VISION'] },
      { name: 'JWT Authentication', projects: ['CoRoomies'] },
    ],
  },
  {
    title: 'Databases',
    description: 'Relational data integrity, querying, and document-oriented storage systems.',
    skills: [
      { name: 'PostgreSQL', projects: ['CoRoomies'] },
      { name: 'MySQL' },
      { name: 'MongoDB' },
    ],
  },
  {
    title: 'Tools & APIs',
    description: 'Version control, API testing, containerization, cloud infrastructure, and automated testing.',
    skills: [
      { name: 'Git' },
      { name: 'GitHub', projects: ['CoRoomies', 'S-VISION'] },
      { name: 'Postman' },
      { name: 'Docker', projects: ['S-VISION'] },
      { name: 'AWS (EC2, S3)' },
      { name: 'Supabase', projects: ['CoRoomies'] },
      { name: 'pytest', projects: ['S-VISION'] },
    ],
  },
];
