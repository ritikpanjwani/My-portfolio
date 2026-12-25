import type { SkillCategory } from '../types';

export const skillCategories: SkillCategory[] = [
  {
    title: 'Programming Languages',
    description: 'Foundational languages used for systems, scripting, algorithms, and application backends.',
    skills: [
      { name: 'Python', type: 'Core / Applied', note: 'Primary language for FastAPI backend & automation' },
      { name: 'JavaScript', type: 'Core / Applied', note: 'Modern ES6+ frontend and interactive UI logic' },
      { name: 'SQL', type: 'Core / Applied', note: 'Complex querying, schema design, and joins' },
    ],
  },
  {
    title: 'Frontend Engineering',
    description: 'Constructing performant, accessible, and responsive user interfaces with modern toolchains.',
    skills: [
      { name: 'React', type: 'Core / Applied', note: 'Component composition, hooks, state patterns' },
      { name: 'HTML5 & Semantic Web', type: 'Core / Applied', note: 'Accessible structure & SEO hierarchy' },
      { name: 'Modern CSS & Flex/Grid', type: 'Core / Applied', note: 'Responsive design tokens & clean layouts' },
      { name: 'Three.js / WebGL', type: 'Learning / Exploring', note: 'Interactive 3D geometry & shaders' },
    ],
  },
  {
    title: 'Backend & APIs',
    description: 'Building structured, testable service layers and asynchronous endpoints.',
    skills: [
      { name: 'FastAPI', type: 'Core / Applied', note: 'Async REST endpoints, Pydantic data models' },
      { name: 'RESTful API Design', type: 'Core / Applied', note: 'Stateless endpoints, HTTP status semantics' },
      { name: 'SQLAlchemy & ORM', type: 'Core / Applied', note: 'Data mapping, transactions, migrations' },
    ],
  },
  {
    title: 'Databases & Storage',
    description: 'Relational data structures, transactional integrity, and document storage.',
    skills: [
      { name: 'PostgreSQL', type: 'Core / Applied', note: 'Relational modeling, indexing, foreign keys' },
      { name: 'MySQL', type: 'Core / Applied', note: 'Relational schemas and querying' },
      { name: 'MongoDB', type: 'Learning / Exploring', note: 'Document collections and schema flexibility' },
    ],
  },
  {
    title: 'Developer Tools & Platforms',
    description: 'Version control workflows, containerization, and environment management.',
    skills: [
      { name: 'Git & GitHub', type: 'Core / Applied', note: 'Branching, PR reviews, commit hygiene' },
      { name: 'Docker', type: 'Learning / Exploring', note: 'Containerization & isolated local dev services' },
      { name: 'Linux & Shell', type: 'Core / Applied', note: 'Bash navigation, process management, permissions' },
    ],
  },
  {
    title: 'Computer Science Fundamentals',
    description: 'Theoretical foundations underpinning scalable and reliable software development.',
    skills: [
      { name: 'Data Structures & Algorithms', type: 'Core / Applied', note: 'Arrays, trees, graphs, sorting, complexity analysis' },
      { name: 'Object-Oriented Programming (OOP)', type: 'Core / Applied', note: 'Encapsulation, inheritance, modularity' },
      { name: 'Database Management Systems (DBMS)', type: 'Core / Applied', note: 'ACID properties, normalization, transaction isolation' },
    ],
  },
  {
    title: 'AI & Emerging Tech',
    description: 'Explorations in intelligent assistants and developer productivity pipelines.',
    skills: [
      { name: 'Speech & Audio Pipelines', type: 'Core / Applied', note: 'SpeechRecognition & text-to-speech integration' },
      { name: 'GenAI & LLM Integration', type: 'Learning / Exploring', note: 'API-driven reasoning, prompting, local agents' },
    ],
  },
];
