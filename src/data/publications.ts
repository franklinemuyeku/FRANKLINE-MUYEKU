export type PublicationStatus = 'Published' | 'In Development' | 'Writing Project' | 'Manuscripts';

export interface BookWork {
  id: string;
  title: string;
  seriesOrSubtitle: string;
  genre: string;
  status: PublicationStatus;
  synopsis: string;
  isbn: string;
  isbnIsPlaceholder: boolean;
  purchaseUrl: string;
  purchaseLabel: string;
  purchaseIsPlaceholder: boolean;
  coverTone: 'gold' | 'obsidian' | 'crimson' | 'charcoal';
  coverImage?: string;
  excerpt: string;
}

export interface JournalPiece {
  id: string;
  title: string;
  kind: 'Reflection' | 'Short Story Excerpt' | 'Craft Note';
  date: string;
  readTime: string;
  summary: string;
}

export const authorProfile = {
  authorName: 'Frankline Muyeku',
  amazonStoreUrl: 'https://www.amazon.com/stores/FRANKLINE-MUYEKU/author/B0GR6GK6P4',
  genres: ['Psychological Suspense', 'Thriller-Romance', 'Mystery & Betrayal', 'Modern African Fiction'],
  literaryInterests: [
    'The darker sides of love, loyalty, and human nature',
    'Psychological suspense where passion meets danger and secrets lead to sacrifice',
    'Character-driven modern African fiction with cinematic pacing',
  ],
  writingPhilosophy:
    'Stories are laboratories for human truth. When characters are placed under the weight of hidden choices, plot stops being decoration and becomes revelation.',
  authorBio:
    'Frankline Muyeku is a rising African author known for blending psychological suspense, emotional depth, and cinematic storytelling. His stories explore the darker sides of love, loyalty, and human nature, creating worlds where passion meets danger, and secrets lead to sacrifice. "Guilt vs Betrayal" marks his debut in a gripping thriller-romance series redefining modern African Fiction.',
};

export const booksData: BookWork[] = [
  {
    id: 'the-weight-of-secrets',
    title: 'The Weight of Secrets',
    seriesOrSubtitle: 'Guilt vs Betrayal · Book One',
    genre: 'Psychological Suspense · Thriller-Romance',
    status: 'Published',
    synopsis:
      'After tragedy shatters her family, Kylie returns to Eldora carrying the weight of secrets and loss. Haunted by memories and driven to reclaim her place as CEO, she finds herself caught in a web of mystery when a cryptic message from an unknown sender arrives—forcing her to untangle friend versus foe before the truth destroys her.',
    isbn: 'Available on Amazon',
    isbnIsPlaceholder: false,
    purchaseUrl: 'https://www.amazon.com/stores/FRANKLINE-MUYEKU/author/B0GR6GK6P4',
    purchaseLabel: 'View on Amazon Author Store',
    purchaseIsPlaceholder: false,
    coverTone: 'gold',
    coverImage: '/photos/book-weight-of-secrets-front.png',
    excerpt:
      'In a city where nothing is as it seems, every choice could mean survival... or ruin.',
  },
  {
    id: 'secrets-dont-die-they-wait',
    title: "Secrets Don't Die, They Wait",
    seriesOrSubtitle: 'Guilt vs Betrayal · Book Two',
    genre: 'Psychological Suspense · Thriller-Romance',
    status: 'In Development',
    synopsis:
      'Book Two of the Guilt vs Betrayal series—expanding the aftermath of buried truths in Eldora, where loyalty is tested and unspoken secrets refuse to stay buried.',
    isbn: 'Book Two · Upcoming Release',
    isbnIsPlaceholder: false,
    purchaseUrl: 'https://www.amazon.com/stores/FRANKLINE-MUYEKU/author/B0GR6GK6P4',
    purchaseLabel: 'Follow Author Store on Amazon',
    purchaseIsPlaceholder: false,
    coverTone: 'obsidian',
    coverImage: '/photos/book-secrets-wait-back.png',
    excerpt: "Some secrets don't die. They Wait.",
  },
  {
    id: 'method-to-my-madness',
    title: 'Method to My Madness',
    seriesOrSubtitle: 'Standalone Novel Project',
    genre: 'Contemporary Psychological Drama',
    status: 'Writing Project',
    synopsis:
      '[Placeholder Synopsis: A novel project examining ambition, perception, and the thin boundary between calculated genius and obsession.]',
    isbn: 'Manuscript in Progress',
    isbnIsPlaceholder: false,
    purchaseUrl: '#contact',
    purchaseLabel: 'Inquire About Manuscript',
    purchaseIsPlaceholder: false,
    coverTone: 'crimson',
    excerpt:
      '[Placeholder Excerpt: Add a working logline or thematic opening sentence for Method to My Madness.]',
  },
  {
    id: 'other-manuscripts',
    title: 'Other Manuscripts & Short Works',
    seriesOrSubtitle: 'Additional Creative Writing & Screen Treatments',
    genre: 'Short Fiction · Essays · Dramatic Drafts',
    status: 'Manuscripts',
    synopsis:
      'A growing archive of short mystery stories, character studies, and narrative experiments bridging literary fiction and screenwriting.',
    isbn: 'Selected Excerpts Available on Request',
    isbnIsPlaceholder: false,
    purchaseUrl: '#journal',
    purchaseLabel: 'Read Journal Notes',
    purchaseIsPlaceholder: false,
    coverTone: 'charcoal',
    excerpt:
      'Every full-length novel begins as a single unanswered question scribbled in a notebook.',
  },
];

export const writingJournalData: JournalPiece[] = [
  {
    id: 'architecture-of-suspense',
    title: 'Why Mystery Plots Resemble Debugging Complex Systems',
    kind: 'Craft Note',
    date: 'Draft Essay',
    readTime: '4 min read',
    summary:
      'Reflections on how data modeling, causal reasoning, and plot construction share the same discipline: tracking hidden state until every clue aligns.',
  },
  {
    id: 'guilt-vs-betrayal-notes',
    title: 'Character Conscience in "Guilt vs Betrayal"',
    kind: 'Reflection',
    date: 'Author Note',
    readTime: '3 min read',
    summary:
      'Exploring why internal conflict endures longer on the page than external spectacle—and how Book One set the stage for its sequel.',
  },
  {
    id: 'opening-scene-sample',
    title: 'Selected Writing Sample — Scene Study',
    kind: 'Short Story Excerpt',
    date: 'Sample Slot',
    readTime: '5 min read',
    summary:
      '[Placeholder: Paste a 400–600 word excerpt or short story here for publishers, editors, and readers to sample your prose voice.]',
  },
];
