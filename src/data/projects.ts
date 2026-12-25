import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'co-roomies',
    slug: 'co-roomies',
    number: '01',
    title: 'CoRoomies',
    subtitle: 'Hostel & PG Management Platform',
    category: 'Full-Stack Web Platform',
    duration: 'Aug 2026 – Oct 2026',
    tagline: 'Gale-Shapley roommate matching, shared-expense ledgers, and hardened auth for shared living.',
    status: 'Live Beta',
    summary:
      'A full-stack hostel and PG management platform designed to improve shared living experiences through Gale-Shapley roommate matching, living groups, messaging, chore scheduling, shared expenses, and notifications.',
    problem:
      'Students and young professionals moving into hostels or shared PGs struggle with incompatible roommate pairings, untracked shared expenses, ambiguous chore ownership, and scattered communication across informal chat threads.',
    intendedUsers:
      'Hostel residents, PG tenants, university students, and flatmates looking for compatible roommates and a structured, transparent system to coordinate daily shared living.',
    engineeringApproach:
      'Engineered with a React + Tailwind CSS frontend and an asynchronous Python + FastAPI backend backed by Supabase PostgreSQL and file storage. Security is enforced via JWT authentication with token-version revocation, OTP-based email verification, rate limiting, and a strict CORS allowlist.',
    architectureDetails: [
      {
        layer: 'React & Tailwind CSS Frontend',
        description:
          'Responsive single-page workspace for roommate discovery, living group coordination, real-time messaging, chore schedules, and expense settlement flows.',
      },
      {
        layer: 'FastAPI Backend & Security Layer',
        description:
          'RESTful APIs protected by JWT authentication with token-version revocation, OTP email verification, per-endpoint rate limiting, and an explicit CORS allowlist.',
      },
      {
        layer: 'Matching & Expense Ledger Engine',
        description:
          'Gale-Shapley stable matching algorithm pairing roommates by lifestyle preferences, alongside a shared-expense ledger computing pairwise debts, net balances, and settlement history.',
      },
      {
        layer: 'Supabase PostgreSQL & Storage',
        description:
          'Relational database persistence for users, groups, matches, chores, and financial records with Supabase file storage for user and group assets.',
      },
    ],
    verifiedStack: [
      { name: 'Python', role: 'Backend Runtime' },
      { name: 'FastAPI', role: 'REST APIs & Security' },
      { name: 'React', role: 'Frontend Interface' },
      { name: 'PostgreSQL', role: 'Relational Database' },
      { name: 'Tailwind CSS', role: 'UI Styling' },
      { name: 'JWT Auth', role: 'Token-Version Revocation' },
      { name: 'Supabase', role: 'DB & File Storage' },
    ],
    implementedFeatures: [
      'Gale-Shapley stable matching algorithm pairing roommates according to lifestyle preferences.',
      'Shared-expense ledger computing pairwise debts, net balances, and settlement history.',
      'Living groups, real-time messaging, chore scheduling, and in-app notifications.',
      'JWT authentication with token-version revocation to invalidate compromised or logged-out sessions.',
      'OTP-based email verification, API rate limiting, and strict CORS allowlist.',
      'Deployed as a live beta using Supabase PostgreSQL and file storage.',
    ],
    engineeringChallenges: [
      'Translating multi-factor lifestyle preferences into deterministic preference rankings for stable Gale-Shapley roommate matching.',
      'Maintaining accurate pairwise debt simplification and settlement history without rounding drift or inconsistent balance states.',
      'Hardening authentication flows against brute-force attempts and stale tokens via rate limiting and server-side token-version revocation.',
    ],
    lessonsLearned: [
      'Combining server-side token_version checks with short-lived JWTs provides immediate session revocation without sacrificing stateless verification speed.',
      'Separating expense share statuses from settlement audit records keeps group balance calculations auditable and predictable.',
    ],
    githubUrl: 'https://github.com/ritikpanjwani/Coroomies',
    liveDemoUrl: 'https://coroomies.pages.dev/',
    screenshotsNote:
      'Live beta is accessible at coroomies.pages.dev (authentication required for workspace views). Add authenticated screenshots of the Matching, Expense Ledger, and Group Chat screens to public/screenshots/coroomies-*.png.',
  },
  {
    id: 's-vision',
    slug: 's-vision',
    number: '02',
    title: 'S-VISION',
    subtitle: 'Multimodal AI Desktop Assistant for the Visually Impaired',
    category: 'Multimodal AI & Systems Engineering',
    duration: 'Feb 2026 – Sep 2026',
    tagline: 'Real-time voice and vision desktop automation with Gemini Live API, agentic tools, and safety gates.',
    status: 'Completed',
    summary:
      'A voice-first multimodal AI desktop assistant engineered on the Google Gemini Live API with bidirectional WebSocket streaming, enabling visually impaired users to operate a PC through real-time spoken conversation—awarded Runner-Up at Prakalp Pradarshanam 2026 (VESIT).',
    problem:
      'Modern desktop operating systems and web workflows rely heavily on visual interfaces and precise pointer navigation, creating significant accessibility barriers for visually impaired users performing everyday tasks such as browsing, managing files, or sending messages.',
    intendedUsers:
      'Visually impaired individuals seeking hands-free, conversational control over desktop applications, web browsers, and communication workflows with reliable safety safeguards.',
    engineeringApproach:
      'Built as a modular Python system combining bidirectional WebSocket audio streaming via the Gemini Live API, a PyQt6 desktop interface, an agentic function-calling layer (OS control, Playwright, PyAutoGUI, OpenCV, MediaPipe), an offline Whisper + Ollama fallback, and a TLS-secured FastAPI mobile dashboard.',
    architectureDetails: [
      {
        layer: 'Voice & Vision Input Layer',
        description:
          'Real-time multilingual audio capture and computer vision perception powered by OpenCV and MediaPipe.',
      },
      {
        layer: 'Gemini Live API & WebSocket Streaming',
        description:
          'Bidirectional WebSocket pipeline enabling low-latency spoken conversation, alongside an offline fallback powered by Whisper and Ollama.',
      },
      {
        layer: 'Agentic Automation & Safety Gate',
        description:
          'Function-calling tool router for OS control and Playwright browser automation, guarded by human-in-the-loop multilingual voice confirmation and action validation before sensitive file, email, or WhatsApp actions.',
      },
      {
        layer: 'Desktop UI, Mobile Dashboard & Test Suite',
        description:
          'PyQt6 desktop client paired with a FastAPI mobile companion dashboard featuring TLS and QR-code pairing, containerized with Docker and verified by 50 passing pytest tests.',
      },
    ],
    verifiedStack: [
      { name: 'Python', role: 'Core Systems Runtime' },
      { name: 'Gemini Live API', role: 'Multimodal Reasoning' },
      { name: 'WebSockets', role: 'Bidirectional Streaming' },
      { name: 'PyQt6', role: 'Desktop Interface' },
      { name: 'FastAPI', role: 'Mobile Dashboard API' },
      { name: 'Playwright', role: 'Browser Automation' },
      { name: 'PyAutoGUI', role: 'OS Control' },
      { name: 'OpenCV', role: 'Computer Vision' },
      { name: 'MediaPipe', role: 'Vision Tracking' },
      { name: 'Whisper', role: 'Offline Speech-to-Text' },
      { name: 'Ollama', role: 'Offline Local LLM' },
      { name: 'Docker', role: 'Containerization' },
      { name: 'pytest', role: '50 Passing Tests' },
    ],
    implementedFeatures: [
      'Real-time spoken PC operation via Google Gemini Live API and bidirectional WebSocket streaming.',
      'Agentic automation layer with function-calling tools for OS control, Playwright browser automation, and OpenCV/MediaPipe computer vision.',
      'Human-in-the-loop safeguards: multilingual voice confirmation and action validation before sensitive file management, email, and WhatsApp operations.',
      'Multilingual voice support and offline execution mode using Whisper and Ollama.',
      'FastAPI-powered mobile dashboard with TLS encryption and QR-code pairing.',
      'Automated pytest suite with 50 passing tests; awarded Runner-Up at Prakalp Pradarshanam 2026 (VESIT).',
    ],
    engineeringChallenges: [
      'Synchronizing bidirectional WebSocket audio streams with asynchronous tool execution without blocking spoken feedback.',
      'Designing deterministic human-in-the-loop confirmation gates so sensitive OS, email, and messaging actions never execute silently.',
      'Maintaining functional parity between cloud Gemini Live inference and the offline Whisper + Ollama pipeline.',
    ],
    lessonsLearned: [
      'Explicit action-validation boundaries and spoken confirmation loops are essential whenever an LLM agent has OS-level or messaging capabilities.',
      'Automated pytest coverage across security, routing, and tool dispatch layers catches regressions early in multi-module AI systems.',
    ],
    githubUrl: 'https://github.com/ritikpanjwani/S_vision',
    liveDemoUrl: undefined,
    screenshotsNote:
      'Add desktop PyQt6 UI, FastAPI mobile TLS dashboard (QR pairing), and Prakalp Pradarshanam 2026 demo screenshots to public/screenshots/svision-*.png.',
  },
];
