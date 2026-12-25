import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'co-roomies',
    slug: 'co-roomies',
    number: '01',
    title: 'CoRoomies',
    category: 'Full-Stack Application / Living Management',
    tagline: 'Making shared living easier to organize.',
    status: 'In Progress',
    summary:
      'A full-stack collaborative platform designed to eliminate daily friction among roommates through structured chore rotation, shared expense balancing, and coordinated household logistics.',
    problem:
      'Living with roommates often creates unnecessary friction over unassigned chores, unbalanced grocery expenses, and forgotten recurring bills. Informal group chats lose context rapidly, leading to missed responsibilities and awkward financial reconciliations.',
    intendedUsers:
      'University students, early-career professionals, and flatmates sharing living spaces who need a centralized, transparent ledger for collective household management.',
    engineeringApproach:
      'Built around a decoupled React client and a high-performance asynchronous FastAPI service. Relational consistency is guarded by PostgreSQL with SQLAlchemy ORM and Alembic schema versioning to maintain transactional integrity across split expense balances.',
    architectureDetails: [
      {
        layer: 'Frontend Interface',
        description:
          'React component tree structured for atomic expense logging, chore status toggles, and real-time ledger balance summaries.',
      },
      {
        layer: 'Backend API Service',
        description:
          'FastAPI REST endpoints handling asynchronous validation, Pydantic data serialization, and authentication logic.',
      },
      {
        layer: 'Database & Migrations',
        description:
          'PostgreSQL relational schema managed with SQLAlchemy ORM models and Alembic version-controlled migration scripts.',
      },
    ],
    verifiedStack: [
      { name: 'React', role: 'Frontend UI & State' },
      { name: 'FastAPI', role: 'Asynchronous REST Backend' },
      { name: 'PostgreSQL', role: 'Relational Database' },
      { name: 'SQLAlchemy', role: 'ORM & Query Layer' },
      { name: 'Alembic', role: 'Database Migrations' },
      { name: 'Python', role: 'Core Backend Runtime' },
    ],
    implementedFeatures: [
      'Relational data models for users, shared households, and split expense transactions.',
      'RESTful endpoints for creating, retrieving, and updating roommate expenses.',
      'Basic split-calculation logic to calculate individual net balances between flatmates.',
      'Initial responsive dashboard wireframe with expense entry forms and household overview.',
      'Database migration pipeline configured with Alembic.',
    ],
    plannedMilestones: [
      'Automated recurring chore scheduler with rotating fair-distribution algorithms.',
      'JWT-based multi-user session management with role-based household permissions.',
      'Push notification alerts for bill due dates and rotational chore reminders.',
      'CSV/receipt export for transparent monthly accounting.',
    ],
    engineeringChallenges: [
      'Designing idempotent transaction handlers for unequal multi-roommate balance splits to prevent rounding discrepancies.',
      'Structuring relational foreign key cascades safely across user deletions and household exits.',
    ],
    lessonsLearned: [
      'Early separation of schema concerns using Pydantic schemas distinct from SQLAlchemy models pays off immediately in FastAPI.',
      'Handling stateful expense reconciliations requires strict transactional isolation levels in relational databases.',
    ],
    githubUrl: 'https://github.com/ritikpanjwani',
    liveDemoUrl: undefined,
  },
  {
    id: 'jarvis-s-vision',
    slug: 'jarvis-s-vision',
    number: '02',
    title: 'Jarvis / S Vision',
    category: 'Voice Assistant / Accessibility Engineering',
    tagline: 'Exploring more natural and accessible ways to interact with technology.',
    status: 'In Progress',
    summary:
      'A voice-driven desktop utility built to explore hands-free computing, contextual operating system automation, and accessibility-oriented speech interactions.',
    problem:
      'Standard graphical operating systems remain heavily biased toward fine motor dexterity with keyboard and mouse. For accessibility or focused hands-free environments, intuitive voice command pathways can significantly lower barriers to everyday computing tasks.',
    intendedUsers:
      'Users looking for hands-free workflow automation, individuals exploring accessible desktop interaction paradigms, and developers investigating speech pipeline integration.',
    engineeringApproach:
      'Built in Python around an event-driven command dispatcher. Audio inputs captured via microphone are fed through a speech recognition layer, matched against recognized intent patterns, and dispatched to OS-level system automation modules with spoken audio confirmations.',
    architectureDetails: [
      {
        layer: 'Audio Input & STT',
        description:
          'Microphone input sampling with noise calibration and SpeechRecognition engine for transcription.',
      },
      {
        layer: 'Command Dispatcher',
        description:
          'Pattern-matching intent parser routing transcribed phrases into deterministic system actions.',
      },
      {
        layer: 'OS Automation Layer',
        description:
          'Subprocess automation scripts controlling application launch, volume, window focus, and file actions.',
      },
      {
        layer: 'Speech Synthesis (TTS)',
        description:
          'Text-to-speech engine providing spoken verification and status responses for accessibility.',
      },
    ],
    verifiedStack: [
      { name: 'Python', role: 'Core Engine & Automation' },
      { name: 'SpeechRecognition', role: 'Voice Input Transcription' },
      { name: 'pyttsx3 / TTS', role: 'Offline Voice Synthesis' },
      { name: 'OS / Subprocess', role: 'System-Level Operations' },
    ],
    implementedFeatures: [
      'Microphone calibration routine to adjust for ambient room noise before listening.',
      'Keyword trigger detection and voice-command phrase transcription.',
      'Command dispatching for common desktop operations (launching browsers, checking system time, opening applications).',
      'Spoken audio confirmation feedback loop for hands-free verification.',
    ],
    plannedMilestones: [
      'Integrating a lightweight local LLM model for natural language intent parsing without cloud dependency.',
      'Continuous conversational context memory across back-and-forth exchanges.',
      'Custom visual feedback overlay widget with speech amplitude waveform indicator.',
      'Customizable macro trigger bindings for multi-step developer workflows.',
    ],
    engineeringChallenges: [
      'Managing audio latency and background ambient acoustic noise false-positives during continuous listening loops.',
      'Ensuring graceful degradation when microphone inputs are noisy or offline.',
    ],
    lessonsLearned: [
      'Ambient noise threshold adjustment is essential before every speech recognition pass to prevent erratic audio triggers.',
      'Decoupling speech capture from task execution via worker threads prevents UI and system lockups.',
    ],
    githubUrl: 'https://github.com/ritikpanjwani',
    liveDemoUrl: undefined,
  },
];
