export interface SocialLink {
  label: string;
  platform: 'linkedin' | 'github' | 'author' | 'x' | 'instagram' | 'facebook' | 'whatsapp';
  href: string;
  handle: string;
  isPlaceholder?: boolean;
}

export interface GalleryPhoto {
  src: string;
  title: string;
  caption: string;
}

export const profileData = {
  fullName: 'Frankline Muyeku',
  brandTagline: 'TECHNOLOGIST · WRITER · ENTREPRENEUR',
  headline: 'Technology. Intelligence. Creativity. Entrepreneurship.',
  subHeadline: 'Ideas into Intelligence. Stories into Impact.',
  location: 'Nyeri / Nairobi, Kenya',
  nationality: 'Kenyan',
  email: 'hello@franklinemuyeku.com',
  emailIsPlaceholder: true,
  whatsappNumber: '+254 713 445 214',
  whatsappHref: 'https://wa.me/254713445214',
  portraitPath: '/photos/portrait-suit.png',
  secondaryPortraitPath: '/photos/gallery-attire.webp',
  portraitCaption: 'Frankline Muyeku — Technologist, Published Author & Creative Entrepreneur',
  shortIntro:
    'I am Frankline Muyeku, a Kenyan technology enthusiast, aspiring data scientist, software developer, writer and creative entrepreneur. My interests lie at the intersection of artificial intelligence, data science, software engineering, cybersecurity and storytelling. I am passionate about transforming ideas into meaningful solutions, exploring emerging technologies and creating stories that connect with people. Through technology and creative expression, I aim to contribute to a future where innovation and imagination work together.',
  principalInterests: [
    'Technology',
    'Data Science',
    'Artificial Intelligence',
    'Software Engineering',
    'Cybersecurity',
    'Writing & Publishing',
    'Film & Storytelling',
    'Entrepreneurship',
  ],
  philosophy:
    'I believe innovation begins with curiosity, grows through knowledge and becomes meaningful when ideas are transformed into solutions that make a difference.',
  personalBackground: {
    summary:
      'Born and raised in Kenya, my journey has always bridged two worlds that are often kept apart: analytical systems and imaginative storytelling. From early curiosity about how computers and networks operate to crafting suspenseful narratives on paper, both paths have been driven by the same impulse—understanding complexity and building experiences that matter.',
    earlyInterestsPrompt:
      '[Optional Note: Add a short personal anecdote about your earliest memory with coding, books, or cinema that sparked your dual path in technology and storytelling.]',
    influences:
      '[Optional Note: Mention key mentors, books, films, or experiences at Lenana School and DeKUT that shaped your worldview.]',
  },
  intellectualInterests: [
    {
      area: 'Artificial Intelligence & Machine Learning',
      detail: 'Applied ML, generative AI workflows, and intelligent student & creative tools.',
    },
    {
      area: 'Data Science & Analytics',
      detail: 'Statistical reasoning, exploratory analysis, predictive modeling, and decision systems.',
    },
    {
      area: 'Software Engineering & Systems',
      detail: 'Full-stack web and mobile applications designed for real Kenyan institutional and housing needs.',
    },
    {
      area: 'Cybersecurity & Networking',
      detail: 'Computer networking fundamentals (CCNA track) and network security principles.',
    },
    {
      area: 'Mathematics & Statistics',
      detail: 'Quantitative foundations supporting machine learning, inference, and analytical rigor.',
    },
    {
      area: 'Creative Writing & Screenwriting',
      detail: 'Psychological thrillers, thriller-romance suspense, dramatic structure, and cinematic screenplays.',
    },
    {
      area: 'Film Production & Entrepreneurship',
      detail: 'Building creative production pipelines, publishing ventures, and talent ecosystems.',
    },
  ],
  futureAspirations: [
    'Pursue advanced graduate studies and research in Computer Science, Artificial Intelligence, and Machine Learning.',
    'Collaborate on international academic research and engineering fellowships.',
    'Build enduring technology companies solving practical infrastructure and productivity problems.',
    'Produce original feature films, screenplays, and multi-book literary series.',
    'Contribute meaningfully to Kenya and Africa’s emerging technology and creative economies.',
  ],
  socials: [
    {
      label: 'LinkedIn',
      platform: 'linkedin',
      href: 'https://www.linkedin.com/in/frankline-muyeku-ba80853b5/',
      handle: 'in/frankline-muyeku-ba80853b5',
      isPlaceholder: false,
    },
    {
      label: 'GitHub',
      platform: 'github',
      href: 'https://github.com/franklinemuyeku/',
      handle: 'github.com/franklinemuyeku',
      isPlaceholder: false,
    },
    {
      label: 'Amazon Author',
      platform: 'author',
      href: 'https://www.amazon.com/stores/FRANKLINE-MUYEKU/author/B0GR6GK6P4',
      handle: 'Amazon Author Store',
      isPlaceholder: false,
    },
    {
      label: 'X (Twitter)',
      platform: 'x',
      href: 'https://x.com/HawiLampard',
      handle: '@HawiLampard',
      isPlaceholder: false,
    },
    {
      label: 'Instagram',
      platform: 'instagram',
      href: 'https://www.instagram.com/f.rank.line/',
      handle: '@f.rank.line',
      isPlaceholder: false,
    },
    {
      label: 'Facebook',
      platform: 'facebook',
      href: 'https://www.facebook.com/franklinemuyeku',
      handle: 'facebook.com/franklinemuyeku',
      isPlaceholder: false,
    },
    {
      label: 'WhatsApp',
      platform: 'whatsapp',
      href: 'https://wa.me/254713445214',
      handle: '+254 713 445 214',
      isPlaceholder: false,
    },
  ] as SocialLink[],
  galleryPhotos: [
    {
      src: '/photos/portrait-suit.png',
      title: 'Executive Portrait',
      caption: 'Formal studio portrait — Technologist, Writer & Entrepreneur.',
    },
    {
      src: '/photos/gallery-attire.webp',
      title: 'Cultural & Formal Style',
      caption: 'Embroidered formal attire portrait.',
    },
    {
      src: '/photos/gallery-casual.webp',
      title: 'Creative & Off-Duty',
      caption: 'Relaxed portrait away from code and manuscripts.',
    },
    {
      src: '/photos/gallery-closeup.webp',
      title: 'Editorial Close-Up',
      caption: 'Author and creator profile shot.',
    },
    {
      src: '/photos/gallery-portrait-1.jpg',
      title: 'Portrait Archive',
      caption: 'Early profile portrait.',
    },
  ] as GalleryPhoto[],
};
