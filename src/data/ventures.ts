export type VentureStage = 'Developing Venture' | 'Vision & Concept in Development';

export interface VentureItem {
  id: string;
  name: string;
  motto?: string;
  stage: VentureStage;
  role: string;
  focusAreas: string[];
  mission: string;
  vision: string;
  currentActivities: string[];
  projectsInDevelopment: string[];
  collaborationOpportunities: string[];
}

export const venturesData: VentureItem[] = [
  {
    id: 'andrade-productions',
    name: 'Andrade Productions',
    stage: 'Developing Venture',
    role: 'Founder & Creative Director',
    focusAreas: ['Publishing', 'Film Production', 'Event Management', 'Screenwriting & Storytelling'],
    mission:
      'To develop, produce, and distribute original stories across print, live events, and screen—combining disciplined production craft with bold narrative voices.',
    vision:
      'An independent Kenyan and pan-African creative studio where books, live cultural experiences, and cinema converge under one production standard.',
    currentActivities: [
      'Supporting independent literary publishing and manuscript development workflows.',
      'Structuring original screenplays, visual treatments, and short-film concepts.',
      'Designing creative event concepts and collaborative production frameworks.',
    ],
    projectsInDevelopment: [
      'Original screenwriting slate and pre-visualization concepts (paired with Frank AI workflow testing).',
      'Literary publishing pipeline for the Guilt vs Betrayal series and upcoming manuscripts.',
      'Concept portfolio for curated creative and campus/community events.',
    ],
    collaborationOpportunities: [
      'Co-productions with independent directors, cinematographers, and editors',
      'Publishing & editorial partnerships',
      'Event curation and creative direction enquiries',
    ],
  },
  {
    id: 'alaric-lior-group',
    name: 'Alaric Lior Group',
    motto: 'A home for every talent. A future for every dream.',
    stage: 'Vision & Concept in Development',
    role: 'Founder & Vision Architect',
    focusAreas: ['Talent Representation', 'Artist & Creator Development', 'Entertainment Ecosystem Strategy'],
    mission:
      'To build an ethical, forward-looking talent management and creative development ecosystem that equips emerging artists, writers, and filmmakers for sustainable careers.',
    vision:
      'A premier African-rooted entertainment group connecting gifted storytellers, performers, and creators with global distribution, mentorship, and ownership.',
    currentActivities: [
      'Defining the organizational blueprint, talent development model, and governance principles.',
      'Researching sustainable creator-monetization, IP protection, and international co-production models.',
      'Building relationships across university creative circles, writers, and early-stage builders.',
    ],
    projectsInDevelopment: [
      'Talent incubation and portfolio-readiness framework (Concept phase).',
      'Long-term integration with Andrade Productions as the production arm.',
    ],
    collaborationOpportunities: [
      'Advisory conversations with entertainment lawyers, producers, and talent managers',
      'Strategic partnerships and seed-stage ecosystem collaborators',
    ],
  },
];

export const filmConceptsData = [
  {
    title: 'Original Screenplays & Treatments',
    format: 'Feature & Short Film Concepts',
    status: 'In Development',
    description:
      '[Placeholder: Add 2–3 loglines of your original screenplays or short film treatments, including genre, runtime target, and thematic focus.]',
  },
  {
    title: 'AI-Assisted Pre-Visualization (Frank AI)',
    format: 'Script-to-Screen R&D',
    status: 'Prototype / Concept',
    description:
      'Testing how screenwriters can translate dramatic beats into visual pitch reels and storyboards prior to full principal photography.',
  },
  {
    title: 'Production Portfolio & Reel',
    format: 'Visual Showcase',
    status: 'Placeholder Ready',
    description:
      '[Placeholder: Embed showreel links, behind-the-scenes stills, or event production photography as projects premiere.]',
  },
];
