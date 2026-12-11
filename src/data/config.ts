// ============================================================
// PORTFOLIO CONFIGURATION — Verified personal & project data
// ============================================================

export const config = {
  // Personal Info
  name: "Bhavesh Kumar",
  firstName: "Bhavesh",
  lastName: "Kumar",
  monogram: "BK",
  eyebrow: "AVAILABLE FOR MEANINGFUL COLLABORATIONS",
  tagline: "Engineering ideas into reality.",
  heroDescription:
    "Computer Science & AI/ML student, developer, and product builder exploring the intersection of intelligent systems and meaningful digital experiences.",
  shortBio:
    "I'm Bhavesh Kumar, a Computer Science Engineering student specializing in AI & ML at REVA University, Bengaluru. I build practical software, explore intelligent systems, and turn ideas into working products.",
  longBio: `I'm pursuing a B.Tech in Computer Science and Engineering (AI & ML) at REVA University, Bengaluru (2025–2029). My work sits at the intersection of backend engineering, artificial intelligence, and product development.

I'm drawn to the parts of engineering that require architectural clarity — designing real-time systems, building AI integrations that genuinely help people, and writing backend logic that holds up under pressure. I learn through implementation: picking up a technology means shipping something real with it.

Alongside my studies, I'm building BeyondPeer, a real-time networking platform for students and professionals, and collaborating on full-stack AI systems with a strong entrepreneurial focus.`,
  location: "Bengaluru, India",
  locationFull: "Bengaluru, Karnataka, India",
  availability: true,
  availabilityText: "Available for meaningful collaborations",

  // Academic
  college: "REVA University, Bengaluru",
  degree: "B.Tech CSE (AI & ML)",
  degreeFull: "B.Tech in Computer Science & Engineering (AI & ML)",
  specialization: "Artificial Intelligence & Machine Learning",
  studyPeriod: "2025 – 2029",
  graduationYear: "2029",

  // Contact (unchanged)
  email: "bhaveshkumawat330@gmail.com",
  emailDisplay: "bhaveshkumawat330@gmail.com",

  // Social Links (unchanged)
  github: "https://github.com/bhavshx-collab",
  linkedin: "https://www.linkedin.com/in/bhavesh-kumar-52b46a301/",
  twitter: "",

  // Resume
  resumeUrl: "/resume/Bhavesh_Kumar_Resume.pdf",
  resumeFileName: "Bhavesh_Kumar_Resume.pdf",

  // Editorial About Highlights
  editorialPillars: [
    "Backend Engineering",
    "Artificial Intelligence",
    "Product Development",
    "Entrepreneurial Building",
  ],

  // EmailJS Config (env-driven)
  emailjs: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "",
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "",
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "",
  },
};

// ============================================================
// SKILLS DATA — Clean Technical Index (no artificial ratings)
// ============================================================

export interface Skill {
  name: string;
  code: string;
}

export interface SkillCategory {
  id: string;
  index: string;
  label: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    index: "01",
    label: "Programming",
    skills: [
      { name: "Python", code: "PY" },
      { name: "C", code: "C" },
      { name: "JavaScript", code: "JS" },
      { name: "TypeScript", code: "TS" },
      { name: "SQL", code: "SQL" },
    ],
  },
  {
    id: "backend",
    index: "02",
    label: "Backend engineering",
    skills: [
      { name: "FastAPI", code: "FA" },
      { name: "Flask", code: "FL" },
      { name: "Node.js", code: "ND" },
      { name: "Express.js", code: "EX" },
      { name: "REST APIs", code: "API" },
      { name: "SQLAlchemy", code: "ORM" },
      { name: "Drizzle ORM", code: "DRZ" },
      { name: "Auth & RBAC", code: "SEC" },
      { name: "WebSockets", code: "WS" },
    ],
  },
  {
    id: "frontend",
    index: "03",
    label: "Frontend development",
    skills: [
      { name: "React", code: "RX" },
      { name: "HTML5", code: "H5" },
      { name: "CSS3", code: "C3" },
      { name: "Tailwind CSS", code: "TW" },
      { name: "Responsive UI", code: "RWD" },
    ],
  },
  {
    id: "ai-ml",
    index: "04",
    label: "AI and machine learning",
    skills: [
      { name: "NumPy", code: "NP" },
      { name: "Pandas", code: "PD" },
      { name: "scikit-learn", code: "SK" },
      { name: "Regression & ML", code: "ML" },
      { name: "Google Gemini API", code: "GEM" },
      { name: "Generative AI", code: "GEN" },
    ],
  },
  {
    id: "databases",
    index: "05",
    label: "Databases and infrastructure",
    skills: [
      { name: "PostgreSQL", code: "PG" },
      { name: "MySQL", code: "MY" },
      { name: "SQLite", code: "SQ" },
      { name: "Redis", code: "RDS" },
      { name: "Supabase", code: "SB" },
      { name: "Firebase Auth", code: "FB" },
      { name: "Docker", code: "DCK" },
      { name: "Vercel", code: "VCL" },
    ],
  },
  {
    id: "tools",
    index: "06",
    label: "Developer tools",
    skills: [
      { name: "Git", code: "GIT" },
      { name: "GitHub", code: "GH" },
      { name: "VS Code", code: "VSC" },
      { name: "Alembic", code: "ALB" },
    ],
  },
];

// ============================================================
// PROJECTS DATA
// ============================================================

export type ProjectStatus = "complete" | "in-progress" | "experimental";
export type ProjectCategory = "backend" | "ai-ml" | "web" | "fullstack";

export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  problem?: string;
  features: string[];
  contributions?: string[];
  projectType?: string;
  role?: string;
  featured?: boolean;
  thumbnailUrl?: string;
  stack: string[];
  category: ProjectCategory[];
  status: ProjectStatus;
  githubUrl: string;
  liveUrl?: string;
  year: string;
  architecture?: string;
  challenges?: string[];
  lessons?: string[];
  futureImprovements?: string[];
}

export const projects: Project[] = [
  {
    id: "beyondpeer",
    number: "01",
    title: "BeyondPeer",
    subtitle: "Real-Time Student & Professional Networking Platform",
    projectType: "Startup Project",
    role: "Founder & Full-Stack Developer",
    featured: true,
    thumbnailUrl: "/projects/beyondpeer.png",
    description:
      "A real-time networking platform where students and professionals meet, exchange ideas, and discover opportunities through interest-based matching, presence tracking, and WebSocket messaging.",
    longDescription:
      "BeyondPeer is my flagship startup product designed to connect students and professionals around shared curiosity rather than passive profile feeds. Built with a React 19 and TypeScript frontend paired with a FastAPI, PostgreSQL, and Redis backend supporting real-time matching, authenticated WebSockets, and WebRTC signaling.",
    problem:
      "Conventional networking tools focus on static resumes and cold outreach instead of immediate, interest-aligned conversations between learners and builders.",
    features: [
      "Interest-based matching for students and professionals",
      "Authenticated WebSockets for presence tracking and real-time messaging",
      "WebRTC audio and video signaling support",
      "Email/password authentication with Argon2id, short-lived JWTs, and rotating HttpOnly refresh cookies",
      "Google OAuth 2.0 / OIDC login with PKCE S256 verification",
    ],
    stack: [
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "SQLAlchemy",
      "WebSockets",
    ],
    category: ["fullstack", "backend", "web"],
    status: "in-progress",
    githubUrl: "https://github.com/bhavshx-collab/studable",
    liveUrl: "https://studable-eight.vercel.app",
    year: "2026",
    architecture:
      "React 19 + TypeScript client connected to a modular FastAPI backend using SQLAlchemy 2.0, Alembic migrations, PostgreSQL persistence, Redis state/presence caching, and authenticated WebSocket/WebRTC channels.",
    challenges: [
      "Maintaining reliable real-time presence and matching across WebSocket reconnects",
      "Implementing rotating HttpOnly refresh tokens alongside Google OAuth 2.0 PKCE flows",
      "Designing a calm, editorial user interface for real-time social interaction",
    ],
    lessons: [
      "Strict state separation between REST auth sessions and WebSocket lifecycles prevents subtle race conditions",
      "End-to-end TypeScript contracts speed up iteration across fast-moving product features",
    ],
  },
  {
    id: "scholarflow-ai",
    number: "02",
    title: "ScholarFlow AI",
    subtitle: "AI-Powered Student Feedback & Support Platform",
    projectType: "Team Project",
    role: "Backend Developer",
    thumbnailUrl: "/projects/scholarflow-ai.png",
    description:
      "Full-stack student feedback management platform that centralises campus concerns and leverages Google Gemini AI to analyse sentiment, identify recurring issues, and generate actionable insights for college administrators.",
    longDescription:
      "ScholarFlow AI is a full-stack student feedback management platform that centralises campus concerns and leverages Google Gemini AI to analyse sentiment, identify recurring issues and generate actionable insights for college administrators.",
    features: [
      "Dedicated student and administrator dashboards.",
      "AI-powered sentiment analysis and feedback summarisation.",
      "Anonymous feedback with identity protection.",
      "Role-based authentication and access control.",
      "Feedback resolution and status tracking.",
      "Secure API architecture.",
    ],
    contributions: [
      "Backend architecture and database schema analysis.",
      "Authentication, RBAC and security documentation.",
      "Anonymous feedback privacy workflow documentation.",
      "API endpoint and payload validation documentation.",
      "GitHub collaboration through a successfully merged pull request.",
    ],
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Drizzle ORM",
      "Firebase Auth",
      "Google Gemini API",
    ],
    category: ["fullstack", "backend", "ai-ml", "web"],
    status: "complete",
    githubUrl: "https://github.com/abhilashsharma515-create/Student-support-Feedback",
    liveUrl: "https://supportfeedback.vercel.app",
    year: "2026",
  },
  {
    id: "momentum-habit-tracker",
    number: "03",
    title: "Momentum",
    subtitle: "Habit Tracking & Consistency Analytics",
    thumbnailUrl: "/projects/momentum.png",
    description:
      "A habit and goal tracking application focused on building consistency through customizable routines, progress analytics, and persistent data storage.",
    longDescription:
      "Momentum is a habit tracker designed around one core idea: showing up consistently matters more than perfect performance. The app helps users define habits, track daily completions, and maintain visibility into their consistency over time.",
    problem:
      "How do you design a habit tracker that encourages consistency without becoming another task management overhead?",
    features: [
      "Habit creation and routine management",
      "Daily completion tracking & streak visualization",
      "Progress analytics and productivity score breakdown",
      "Persistent cloud/database storage",
      "Clean, focused interface",
    ],
    stack: ["JavaScript", "Supabase", "Python", "Flask", "SQLAlchemy"],
    category: ["backend", "web", "fullstack"],
    status: "complete",
    githubUrl: "https://github.com/bhavshx-collab/Momentum",
    liveUrl: "https://momentum-theta-ecru.vercel.app",
    year: "2024",
    challenges: [
      "Designing streak calculation logic that handles missed days correctly",
      "Making the daily check-in feel lightweight and frictionless",
    ],
    lessons: [
      "UX friction matters enormously for habits — every extra click reduces compliance",
      "Date/time handling for daily streaks needs careful timezone consideration",
    ],
    futureImprovements: [
      "Habit grouping and categories",
      "Weekly/monthly analytics",
      "Reminder notifications",
    ],
  },
  {
    id: "expense-tracker",
    number: "04",
    title: "ExpenseFlow",
    subtitle: "Personal & Business Expense Management",
    thumbnailUrl: "/projects/expense-tracker.png",
    description:
      "A finance application for recording, categorizing, and reviewing expenses with role views and persistent database storage.",
    longDescription:
      "Designed and built an expense management application that allows users to log expenses with categories, manage reimbursement flows, and review spending history with persistent storage.",
    problem:
      "How do you build a reliable finance tool that persists data, handles CRUD operations cleanly, and stays straightforward to use?",
    features: [
      "Add, edit, and delete expense entries",
      "Category-based organization",
      "Expense history with filtering",
      "Database persistence & role views",
      "Clean, functional UI",
    ],
    stack: ["Python", "Flask", "SQLAlchemy", "SQLite", "HTML", "CSS"],
    category: ["backend", "web"],
    status: "complete",
    githubUrl: "https://github.com/bhavshx-collab/expence_tracker",
    liveUrl: "https://expencetracker-xi.vercel.app",
    year: "2024",
    architecture:
      "Web application with structured relational models for expense, user, and category entities. CRUD routes handle expense operations with validation.",
    challenges: [
      "Designing a clean data model for flexible categorization",
      "Handling form validation and user feedback gracefully",
    ],
    lessons: [
      "Clean data models make CRUD implementations straightforward",
      "User feedback on operations (success/error states) is essential even in simple apps",
    ],
    futureImprovements: [
      "Monthly/weekly spending analytics",
      "Budget goal setting",
      "Export to CSV",
    ],
  },
  {
    id: "approval-workflow",
    number: "05",
    title: "Approval Workflow",
    subtitle: "Role-Based Request Management System",
    description:
      "A web application for submitting, reviewing, approving, and rejecting requests across user and administrator roles with protected routes.",
    longDescription:
      "Built a full-stack web application that implements a structured approval workflow. Users can submit requests that flow through an admin review process — with approve/reject actions, status tracking, and persistent storage. The system handles role separation cleanly, with protected routes preventing unauthorized access.",
    problem:
      "How do you build a structured approval system where multiple roles interact with requests differently, while keeping data consistent and access controlled?",
    features: [
      "User authentication with session management",
      "Admin and standard user roles",
      "Request submission and tracking",
      "Approve / Reject workflow with status updates",
      "Protected routes per role",
      "SQLite database persistence with SQLAlchemy",
    ],
    stack: ["Python", "Flask", "SQLAlchemy", "SQLite", "HTML", "CSS"],
    category: ["backend", "fullstack", "web"],
    status: "complete",
    githubUrl: "https://github.com/bhavshx-collab/approval-workflow-app",
    liveUrl: "",
    year: "2024",
    architecture:
      "Flask application with blueprint-based routing, SQLAlchemy ORM models, Jinja2 templates, and session-based authentication. Database relationships handle user–request associations.",
    challenges: [
      "Designing the role-based access control without an external library",
      "Keeping session state consistent across multiple request flows",
      "Modeling the approval state machine in the database cleanly",
    ],
    lessons: [
      "Role-based systems benefit from clearly defined permission boundaries at the route level",
      "SQLAlchemy's ORM simplifies state transitions when models are designed thoughtfully",
    ],
    futureImprovements: [
      "Email notifications on status change",
      "Audit log for all approval actions",
      "REST API layer for frontend decoupling",
    ],
  },
  {
    id: "ai-resume-scorer",
    number: "06",
    title: "AI Resume Scoring",
    subtitle: "ML-Based Resume Evaluation Experiment",
    description:
      "An experimental project exploring regression-based resume scoring and structured feature evaluation using skills, projects, and experience.",
    longDescription:
      "An experimental system that applies regression and NLP preprocessing techniques to analyze resumes, extract structured features such as skills, projects, and experience, and generate interpretable scores.",
    problem:
      "Can machine learning provide meaningful, reproducible scoring signals on structured resume features — and what preprocessing does that require?",
    features: [
      "Resume text extraction and preprocessing",
      "Structured feature extraction (skills, projects, experience)",
      "Regression-based ML scoring experiments",
      "Interpretability and improvement feedback",
    ],
    stack: ["Python", "Pandas", "NumPy", "scikit-learn"],
    category: ["ai-ml", "backend"],
    status: "experimental",
    githubUrl: "",
    liveUrl: "",
    year: "2025",
    challenges: [
      "Resume text formats vary wildly — preprocessing is nontrivial",
      "Defining objective feature weights for regression evaluation",
      "Avoiding biased scoring criteria",
    ],
    lessons: [
      "Data quality and feature engineering dominate ML project outcomes",
      "Deterministic rule checks complement regression models in hybrid evaluation tasks",
    ],
    futureImprovements: [
      "Integration with job description matching",
      "Transformer embeddings for semantic comparison",
      "Structured benchmark dataset for validation",
    ],
  },
];

// ============================================================
// JOURNEY / EDUCATION / EXPERIENCE DATA (Verified only)
// ============================================================

export interface JourneyItem {
  id: string;
  type: "education" | "experience" | "milestone" | "certification";
  typeLabel: string;
  title: string;
  organization: string;
  period: string;
  description: string;
  tags?: string[];
  link?: string;
}

export const journey: JourneyItem[] = [
  {
    id: "btech",
    type: "education",
    typeLabel: "Education",
    title: "B.Tech in Computer Science & Engineering (AI & ML)",
    organization: "REVA University, Bengaluru",
    period: "2025 – 2029 (Expected)",
    description:
      "Pursuing undergraduate engineering with specialization in Artificial Intelligence & Machine Learning. Focused on algorithms, database systems, backend architecture, and applied machine learning.",
    tags: ["AI & ML", "Data Structures", "DBMS", "Computer Networks", "Software Engineering"],
  },
  {
    id: "freelance-krishna-modular",
    type: "experience",
    typeLabel: "Practical Experience",
    title: "Freelance Web Development",
    organization: "Krishna Modular Interiors",
    period: "2025",
    description:
      "Built and deployed a responsive business website with service pages, project galleries, and contact functionality. Managed custom domain integration and production deployment on Vercel.",
    tags: ["Responsive Web", "Deployment", "Vercel", "Domain Integration"],
    link: "https://krishna-modular.vercel.app",
  },
  {
    id: "beyondpeer-building",
    type: "milestone",
    typeLabel: "Product Building",
    title: "Building BeyondPeer & Full-Stack Systems",
    organization: "Independent & Collaborative Engineering",
    period: "2025 – Present",
    description:
      "Architecting BeyondPeer (real-time student and professional networking with FastAPI, PostgreSQL, Redis, and WebSockets) alongside collaborative AI platforms like ScholarFlow AI.",
    tags: ["FastAPI", "PostgreSQL", "Redis", "WebSockets", "Google Gemini API"],
  },
  {
    id: "backend-ml-foundations",
    type: "milestone",
    typeLabel: "Engineering Foundations",
    title: "Backend Systems & Machine Learning Fundamentals",
    organization: "Project-Based Learning",
    period: "2023 – 2024",
    description:
      "Developed database-backed applications with Flask, SQLAlchemy, and SQLite while studying supervised learning, regression modeling, and feature engineering with Python, NumPy, Pandas, and scikit-learn.",
    tags: ["Python", "Flask", "SQLAlchemy", "scikit-learn", "NumPy"],
  },
];

// ============================================================
// CERTIFICATIONS & COURSES (Verified only)
// ============================================================

export interface Achievement {
  id: string;
  type: "certification" | "academic" | "hackathon" | "milestone";
  title: string;
  issuer: string;
  date: string;
  description: string;
  credentialUrl?: string;
  skills?: string[];
  featured?: boolean;
}

export const achievements: Achievement[] = [
  {
    id: "nptel-python-ds",
    type: "certification",
    title: "Python with Data Structures",
    issuer: "NPTEL",
    date: "Coursework",
    description:
      "Completed structured coursework covering Python programming fundamentals, algorithmic problem-solving, and core data structures.",
    skills: ["Python", "Data Structures", "Algorithms"],
    featured: true,
  },
];
