// ---- Edit this file to update the portfolio. Empty links are hidden automatically. ----

export const profile = {
  name: 'Ali Amir',
  role: 'Full-Stack Developer · MERN Stack',
  location: 'Karachi, Pakistan',
  intro:
    'I build secure, responsive web applications with React, Node.js and modern databases, and I like adding AI where it genuinely helps.',
  about: [
    "I'm a BSCS graduate from UBIT, University of Karachi, and a full-stack developer who enjoys connecting a clean interface to a solid, well-secured backend.",
    'My recent work includes an AI interview platform, an AI resume matcher, a banking API with rule-based fraud detection, and a healthcare appointment system with role-based access.',
    'I care about maintainable code, sensible security defaults and small details, from component structure to load times.',
  ],
  email: 'ali.amirafaq007@gmail.com',
  github: 'https://github.com/aliamir007',
  linkedin: 'https://linkedin.com/in/ali-amir-5b3156263',
  resume: '/Ali_Amir_Resume.pdf',
}

export const skills = [
  { group: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C/C++', 'SQL'] },
  { group: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS', 'Vite', 'HTML/CSS'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'JWT Auth', 'RBAC'] },
  { group: 'Data & AI', items: ['MongoDB', 'PostgreSQL', 'Supabase', 'Google Gemini', 'Ollama'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Postman', 'Vercel', 'Cloudinary'] },
]

// github / live: leave '' if not available yet — the button simply won't show.
export const projects = [
  {
    title: 'CareerFit',
    tag: 'AI Resume Matcher',
    date: 'June 2026',
    summary:
      'An AI recruitment platform that parses resumes, extracts skills and ranks candidates against recruiter requirements using Google Gemini.',
    points: [
      'End-to-end recruiter and candidate workflows with JWT-secured authentication',
      'Cloudinary resume uploads, job posting and ranked candidate matching',
    ],
    stack: ['React', 'Vite', 'Tailwind', 'Node.js', 'Express', 'MongoDB', 'Gemini'],
    github: 'https://github.com/aliamir007/CareerFit',
    live: '',
  },
  {
    title: 'Cognivo',
    tag: 'AI Interview System',
    date: 'Oct 2026',
    summary:
      'An AI interview platform where LLM agents generate job-specific questions across 5 stages, adapt difficulty and score candidates in 4 categories.',
    points: [
      'Supabase Auth for recruiters; emailed invites with hashed, expiring tokens',
      'Signed candidate access tokens, browser voice input and spoken questions',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'Supabase', 'Ollama', 'Gemini'],
    github: 'https://github.com/aliamir007/Cognivo', // TODO: add Cognivo repo URL
    live: '',
  },
  {
    title: 'Bank Account Management System',
    tag: 'Banking API + Fraud Detection',
    date: 'July 2026',
    summary:
      'A backend banking API with customer/admin authorization, transaction history and secure money transfers using MongoDB transactions.',
    points: [
      '3 configurable fraud rules (large, rapid, unusual) with weighted risk scoring',
      'Automated fraud alerts and full audit logging for compliance traceability',
    ],
    stack: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'JWT'],
    github: 'https://github.com/aliamir007/Banking-System', 
    live: 'https://banking-system-frontend-nine.vercel.app/',
  },
  {
    title: 'MediBook',
    tag: 'Hospital Appointment System',
    date: ' Feb 2026',
    summary:
      'A full-stack appointment platform with separate patient, doctor and admin experiences, availability management and email notifications.',
    points: [
      'Role-based access control, JWT cookies and protected API routes',
      'Admin dashboard with statistics, department and user management',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind', 'Nodemailer'],
    github: 'https://github.com/aliamir007/Hospital-Appointment-System',
    live: 'https://hospital-appointment-system-ebon.vercel.app',
  },
  {
    title: 'Bug Hunter',
    tag: 'Debugging Competition Platform',
    date: 'Oct 2026',
    summary:
      'A four-round debugging competition platform with 21 questions, a 12-bug code review, timed rounds, a live leaderboard and QR-verifiable certificates.',
    points: [
      'PostgreSQL Row-Level Security and role-checked database functions',
      'Encrypted HttpOnly sessions, CSRF protection and rate limiting',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'Supabase', 'PostgreSQL', 'Vercel'],
    github: 'https://github.com/aliamir007/Bug-Hunter', 
    live: 'https://bug-hunter-plum.vercel.app/',
  },
]

// Smaller projects from GitHub (descriptions taken from the repo summaries on your profile).
export const moreProjects = [
  {
    title: 'Flight Ticket System',
    summary: 'Premium airline booking app with flight search and filters, an interactive seat map, passenger forms, booking summary and a secure payment flow.',
    stack: ['React', 'Vite', 'JavaScript'],
    github: 'https://github.com/aliamir007/Flight-Ticket-System',
  },
  {
    title: 'ShopSphere',
    summary: 'Modern e-commerce marketplace UI with product browsing, flash sales, cart and checkout, wishlist, user dashboard and seller analytics.',
    stack: ['React', 'JavaScript', 'Responsive UI'],
    github: 'https://github.com/aliamir007/E-commerce-platform',
  },
  {
    title: 'Weather App',
    summary: 'Responsive weather app that fetches real-time conditions for any city using a third-party REST API.',
    stack: ['HTML', 'CSS', 'JavaScript', 'REST API'],
    github: 'https://github.com/aliamir007/Weather-App',
  },
]

export const highlights = [
  'Bug Hunter Module Lead, Code Connect 2026, UBIT',
  'Google AI for Data Analysis (Coursera), Jun 2026',
  'A-Levels Silver Medal, Whales College',
]
