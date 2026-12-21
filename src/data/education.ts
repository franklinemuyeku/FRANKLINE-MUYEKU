export interface EducationRecord {
  institution: string;
  level: string;
  programme: string;
  detail: string;
  status: 'Completed' | 'Current Education';
  period: string;
}

export interface LeadershipItem {
  role: string;
  organization: string;
  status: 'Current Leadership Position' | 'Past / Initiative';
  summary: string;
  highlights: string[];
}

export interface CertificationItem {
  title: string;
  category: 'Cisco & Networking' | 'Data Science' | 'Programming' | 'AI & Machine Learning' | 'Cybersecurity';
  issuer: string;
  status: 'Completed & Verified' | 'In Progress / Study Track';
  verificationUrl?: string;
  note: string;
}

export interface JourneyMilestone {
  phase: string;
  title: string;
  category: 'Education' | 'Technology' | 'Writing' | 'Leadership' | 'Vision';
  description: string;
}

export const educationData: EducationRecord[] = [
  {
    institution: 'Dedan Kimathi University of Technology (DeKUT)',
    level: 'Undergraduate University',
    programme: 'BSc Data Science and Analytics',
    detail: 'School of Computer Science, Data Science and IT · Relevant coursework in statistics, programming, databases, and machine learning.',
    status: 'Current Education',
    period: 'Present',
  },
  {
    institution: 'Lenana School',
    level: 'Secondary Education',
    programme: 'Kenya Certificate of Secondary Education (KCSE)',
    detail: 'Achieved KCSE Mean Grade B+, laying a strong quantitative and leadership foundation.',
    status: 'Completed',
    period: 'Alumni',
  },
];

export const leadershipData: LeadershipItem[] = [
  {
    role: 'Vice President',
    organization: 'Data Science and Analytics Club, DeKUT',
    status: 'Current Leadership Position',
    summary:
      'Co-leading student technical initiatives, peer-to-peer learning culture, and community growth within DeKUT’s Data Science and Analytics ecosystem.',
    highlights: [
      'Played an active role in establishing and structuring the Data Science and Analytics Club.',
      'Coordinating peer study sessions, technical workshops, and collaborative data projects.',
      'Building the DeKUT Data Science Portal concept to centralize student academic resources.',
    ],
  },
  {
    role: 'Student Builder & Peer Mentor',
    organization: 'University Tech & Creative Circles',
    status: 'Current Leadership Position',
    summary:
      'Supporting fellow students across software development, data analytics study tracks, and creative storytelling projects.',
    highlights: [
      '[Placeholder: Add specific hackathons, study bootcamps, or campus events you helped organize.]',
    ],
  },
];

export const certificationsData: CertificationItem[] = [
  {
    title: 'CCNA / Computer Networking Study Track',
    category: 'Cisco & Networking',
    issuer: 'Cisco Networking Academy (Target / Study)',
    status: 'In Progress / Study Track',
    note: 'Actively studying routing, switching, IP connectivity, and network fundamentals. Verification link will be published upon exam completion.',
  },
  {
    title: 'Network Security Fundamentals',
    category: 'Cybersecurity',
    issuer: 'Cybersecurity Training Track',
    status: 'In Progress / Study Track',
    note: 'Developing practical knowledge of network defense, threat vectors, and security hygiene.',
  },
  {
    title: 'Data Science & Python Analytics',
    category: 'Data Science',
    issuer: '[Placeholder: Add Issuing Institution]',
    status: 'In Progress / Study Track',
    note: 'Replace with earned certificates and official Credly / Coursera / university verification links once completed.',
  },
  {
    title: 'Machine Learning & Generative AI Track',
    category: 'AI & Machine Learning',
    issuer: '[Placeholder: Add Issuing Institution]',
    status: 'In Progress / Study Track',
    note: 'Documenting structured coursework and practical AI project milestones.',
  },
  {
    title: 'Full-Stack Web & Software Development',
    category: 'Programming',
    issuer: '[Placeholder: Add Issuing Institution]',
    status: 'In Progress / Study Track',
    note: 'Applied through real builds including the DeKUT Data Science Portal and Andrade Housing System.',
  },
];

export const awardsAndRecognitionData = [
  {
    title: 'Published Author — "The Weight of Secrets"',
    context: 'Literary Achievement',
    detail: 'Completed and published Book One of the Guilt vs Betrayal series while pursuing undergraduate studies.',
  },
  {
    title: 'KCSE Mean Grade B+ — Lenana School',
    context: 'Academic Achievement',
    detail: 'Strong national examination performance leading to admission into BSc Data Science and Analytics at DeKUT.',
  },
  {
    title: 'Vice Presidency & Founding Contribution — DeKUT DSA Club',
    context: 'Student Leadership',
    detail: 'Recognized peer leadership in establishing and growing the Data Science and Analytics student community.',
  },
  {
    title: 'Future Fellowships, Scholarships & Hackathons',
    context: 'Ongoing Milestones',
    detail: '[Placeholder: Dedicated slot for upcoming academic awards, hackathon placements, fellowships, and press features.]',
  },
];

export const journeyTimelineData: JourneyMilestone[] = [
  {
    phase: 'Foundation',
    title: 'Lenana School & Academic Discipline',
    category: 'Education',
    description:
      'Completed secondary education at Lenana School with a KCSE Mean Grade of B+, cultivating curiosity in science, writing, and leadership.',
  },
  {
    phase: 'University',
    title: 'BSc Data Science and Analytics at DeKUT',
    category: 'Education',
    description:
      'Enrolled at Dedan Kimathi University of Technology (School of Computer Science, Data Science and IT) to build formal expertise in data, math, and computing.',
  },
  {
    phase: 'Authorship',
    title: 'Publishing "The Weight of Secrets"',
    category: 'Writing',
    description:
      'Entered the literary world as a published author with Guilt vs Betrayal, Book One—establishing an enduring creative voice alongside technical study.',
  },
  {
    phase: 'Leadership',
    title: 'Co-Establishing & Serving as VP of DeKUT DSA Club',
    category: 'Leadership',
    description:
      'Helped establish the Data Science and Analytics Club and took on the role of Vice President to foster peer collaboration and technical growth.',
  },
  {
    phase: 'Building',
    title: 'DeKUT Portal, Andrade Housing & Frank AI',
    category: 'Technology',
    description:
      'Applied React, TypeScript, Python, and Supabase to student platforms and property systems while prototyping AI-assisted filmmaking workflows.',
  },
  {
    phase: 'Horizon',
    title: 'Andrade Productions, Alaric Lior Group & AI Research',
    category: 'Vision',
    description:
      'Working toward graduate AI/CS research, scalable African tech ventures, original cinema, and a home for emerging creative talent.',
  },
];
