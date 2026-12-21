export type ProjectStatus = 'Active Build' | 'In Development' | 'Concept & Architecture';

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  status: ProjectStatus;
  shortSummary: string;
  description: string;
  problemSolved: string;
  role: string;
  technologies: string[];
  features: string[];
  lessonsLearned: string;
  githubUrl: string;
  liveUrl?: string;
  githubIsPlaceholder: boolean;
  liveIsPlaceholder?: boolean;
  previewLabel: string;
  featured: boolean;
}

export interface SkillCategory {
  category: string;
  practised: string[];
  currentlyLearning: string[];
}

export const projectsData: ProjectItem[] = [
  {
    id: 'dekut-data-science-portal',
    name: 'DeKUT Data Science Portal',
    category: 'EdTech · Web & Mobile Platform',
    status: 'Active Build',
    shortSummary:
      'A student-centered academic hub and portal assistant built for Data Science and Analytics peers at Dedan Kimathi University of Technology.',
    description:
      'The DeKUT Data Science Portal unifies academic resources, structured coursework guides, peer collaboration tools, and an intelligent portal assistant into one accessible web and mobile experience.',
    problemSolved:
      'University students often struggle with fragmented lecture notes, scattered past papers, and slow access to programme-specific guidance across messaging groups.',
    role: 'Creator, Lead Architect & Full-Stack Developer',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Cloudflare Workers', 'APIs'],
    features: [
      'Structured academic resource repository organized by semester and unit',
      'Interactive portal assistant for quick academic and programme queries',
      'Student community announcements and Data Science Club updates',
      'Live authenticated portal hosted on Cloudflare Workers',
    ],
    lessonsLearned:
      'Designed user-first information architecture for real student workflows, managed relational data modeling in Supabase, and deployed live authentication flows on Cloudflare Workers.',
    githubUrl: 'https://github.com/franklinemuyeku',
    liveUrl: 'https://dekut-data-science-portal.franklynmuyeku.workers.dev/login',
    githubIsPlaceholder: false,
    liveIsPlaceholder: false,
    previewLabel: 'Live Portal · Student Hub · Resource Index',
    featured: true,
  },
  {
    id: 'frank-ai',
    name: 'Frank AI',
    category: 'Generative AI · Film & Screenwriting',
    status: 'In Development',
    shortSummary:
      'An AI-assisted filmmaking concept empowering screenwriters to transform written scripts into visual storyboards and AI-generated film sequences.',
    description:
      'Frank AI bridges the gap between independent screenwriters and visual production by mapping screenplay scenes, dialogue, and mood cues into structured pre-visualization and generative video pipelines.',
    problemSolved:
      'Independent writers and emerging filmmakers—especially in Africa—often lack the capital and studio infrastructure to visualize scripts for pitches, investors, and early production.',
    role: 'Founder, Concept Designer & AI Workflow Architect',
    technologies: ['Python', 'Generative AI', 'APIs', 'TypeScript', 'React'],
    features: [
      'Screenplay scene parsing and beat-by-beat shot breakdown',
      'Character & visual consistency prompt orchestration',
      'Intended workflow from script upload to storyboard & generated clip preview',
      'Director’s notes and pitch-deck export pipeline',
    ],
    lessonsLearned:
      'Explored how structured screenplay syntax maps to generative model conditioning, and identified the engineering challenges of visual continuity across multi-shot AI sequences.',
    githubUrl: 'https://github.com/franklinemuyeku',
    githubIsPlaceholder: false,
    previewLabel: 'Script Parser → Scene Breakdown → Visual Pipeline',
    featured: true,
  },
  {
    id: 'andrade-housing-system',
    name: 'Andrade Housing System',
    category: 'PropTech · SaaS Architecture',
    status: 'Concept & Architecture',
    shortSummary:
      'A multi-tenant accommodation management and house-finding platform engineered for landlords, property managers, and student/urban tenants.',
    description:
      'Andrade Housing System streamlines rental operations and vacant-house discovery through dedicated dashboards for tenant onboarding, rent tracking, arrears/debt management, and unit availability.',
    problemSolved:
      'Manual spreadsheet and paper rent ledgers lead to billing disputes, untracked arrears, and slow discovery of verified vacant student and residential housing.',
    role: 'Product Designer & Systems Developer',
    technologies: ['TypeScript', 'React', 'Supabase', 'HTML/CSS', 'REST APIs'],
    features: [
      'Multi-tenant property and unit directory with real-time vacancy flags',
      'Automated rental payment logs, balances, and debt tracking',
      'Tenant profile management and lease milestone records',
      'House-finding discovery portal for prospective tenants',
    ],
    lessonsLearned:
      'Modeled multi-tenant access control boundaries, financial ledger state transitions, and clear dashboard UX for non-technical property owners.',
    githubUrl: 'https://github.com/franklinemuyeku',
    githubIsPlaceholder: false,
    previewLabel: 'Multi-Tenant Ledger · Vacancy Map · Rent & Debt Tracking',
    featured: true,
  },
];

export const skillsData: SkillCategory[] = [
  {
    category: 'Programming',
    practised: ['Python', 'JavaScript', 'TypeScript'],
    currentlyLearning: ['Algorithmic Optimization', 'Systems Design Patterns'],
  },
  {
    category: 'Web Development',
    practised: ['HTML', 'CSS', 'React'],
    currentlyLearning: ['Next.js SSR & Metadata', 'Advanced Accessibility'],
  },
  {
    category: 'Backend & Data Layer',
    practised: ['Supabase', 'REST APIs'],
    currentlyLearning: ['PostgreSQL Performance Tuning', 'Edge Functions'],
  },
  {
    category: 'Data Science',
    practised: ['Python Data Analysis', 'Statistics & Probability'],
    currentlyLearning: ['Statistical Inference', 'Time-Series & Predictive Modeling'],
  },
  {
    category: 'Artificial Intelligence',
    practised: ['Generative AI Workflows', 'Prompt & Pipeline Prototyping'],
    currentlyLearning: ['Machine Learning Foundations', 'Deep Learning & Model Evaluation'],
  },
  {
    category: 'Systems & Tooling',
    practised: ['Linux', 'Windows', 'Git & GitHub'],
    currentlyLearning: ['Containerization (Docker)', 'Automated CI/CD'],
  },
  {
    category: 'Networking',
    practised: ['Computer Networking Fundamentals'],
    currentlyLearning: ['CCNA Routing & Switching Studies'],
  },
  {
    category: 'Cybersecurity',
    practised: ['Network Security Fundamentals'],
    currentlyLearning: ['Applied Threat Analysis & Defensive Security'],
  },
];
