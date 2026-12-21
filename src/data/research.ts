export interface ResearchArea {
  title: string;
  focus: string;
  questions: string[];
}

export interface BlogArticle {
  id: string;
  title: string;
  category: 'Data & AI' | 'Software Engineering' | 'Cybersecurity' | 'Creativity & Entrepreneurship';
  date: string;
  readTime: string;
  excerpt: string;
  isDraftPlaceholder?: boolean;
}

export const researchInterestsData: ResearchArea[] = [
  {
    title: 'Artificial Intelligence & Generative Systems',
    focus: 'Multimodal creative tools and structured reasoning in generative workflows.',
    questions: [
      'How can script-to-visual AI pipelines preserve narrative continuity for independent filmmakers?',
      'How can domain-tuned student assistants improve academic navigation in African universities?',
    ],
  },
  {
    title: 'Applied Data Science & Decision Analytics',
    focus: 'Using statistical modeling and clean data pipelines to solve local institutional challenges.',
    questions: [
      'What predictive indicators help student cohorts succeed in quantitative STEM degrees?',
      'How can housing and property ledgers leverage lightweight analytics to reduce vacancy friction?',
    ],
  },
  {
    title: 'Cybersecurity & Network Resilience',
    focus: 'Foundational network security, secure web architectures, and privacy-preserving applications.',
    questions: [
      'How can small digital platforms in Kenya adopt strong security baselines by default?',
    ],
  },
];

export const blogArticlesData: BlogArticle[] = [
  {
    id: 'intersection-tech-storytelling',
    title: 'Why Technologists Need Storytelling—and Storytellers Need Systems Thinking',
    category: 'Creativity & Entrepreneurship',
    date: 'Featured Essay · Draft',
    readTime: '5 min read',
    excerpt:
      'A personal reflection on combining a BSc in Data Science and Analytics with novel writing, screenwriting, and building software products.',
    isDraftPlaceholder: true,
  },
  {
    id: 'building-dekut-ds-portal',
    title: 'Designing the DeKUT Data Science Portal for Real Student Workflows',
    category: 'Software Engineering',
    date: 'Build Log · Draft',
    readTime: '6 min read',
    excerpt:
      'Architectural lessons from structuring academic resources, Supabase backends, and an assistant interface for university peers.',
    isDraftPlaceholder: true,
  },
  {
    id: 'ccna-cybersecurity-notes',
    title: 'Notes from Studying Computer Networking & Security Alongside Data Science',
    category: 'Cybersecurity',
    date: 'Study Notes · Draft',
    readTime: '4 min read',
    excerpt:
      'Why understanding packets, routing, and network defense makes any aspiring AI engineer or full-stack developer sharper.',
    isDraftPlaceholder: true,
  },
];

export const currentlyExploringData = [
  'Statistical machine learning & model evaluation in Python',
  'Cisco CCNA networking & network security fundamentals',
  'Generative AI script-to-scene orchestration for Frank AI',
  'Drafting "Secrets Don’t Die, They Wait" & "Method to My Madness"',
  'Mobile application architecture for the DeKUT Data Science ecosystem',
];

export const resourcesData = [
  {
    title: 'DeKUT Data Science Study Roadmap',
    type: 'Academic Resource',
    description: 'Curated unit guides, Python notebooks, and peer learning links (linked with DeKUT DSA Club initiatives).',
  },
  {
    title: 'Networking & CCNA Lab Notes',
    type: 'Study Notes',
    description: '[Placeholder: Link your public GitHub study notes or packet tracer topologies as you publish them.]',
  },
  {
    title: 'Screenwriting & Plot Architecture Templates',
    type: 'Creative Tool',
    description: '[Placeholder: Share downloadable beat-sheet or character bible templates for fellow writers.]',
  },
];

export const recommendationsPlaceholders = [
  {
    quote:
      '[Placeholder Recommendation: Request a short endorsement from a DeKUT lecturer or academic advisor highlighting your analytical rigor, curiosity, and initiative.]',
    author: 'Faculty / Academic Mentor',
    role: 'School of Computer Science, Data Science & IT (Pending)',
  },
  {
    quote:
      '[Placeholder Recommendation: Request a testimonial from a DeKUT Data Science Club executive peer or software collaborator regarding your leadership and execution.]',
    author: 'Club / Technical Collaborator',
    role: 'Peer Leader / Developer (Pending)',
  },
  {
    quote:
      '[Placeholder Recommendation: Add a reader review, editor quote, or creative partner endorsement for your literary and production work.]',
    author: 'Editorial / Creative Partner',
    role: 'Publishing & Film Network (Pending)',
  },
];
