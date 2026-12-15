export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Medical Professional';

export type BodySystem =
  | 'Cardiovascular'
  | 'Muscular'
  | 'Nervous'
  | 'Skeletal'
  | 'Respiratory'
  | 'Digestive'
  | 'Endocrine'
  | 'Urinary'
  | 'Reproductive'
  | 'Lymphatic'
  | 'Integumentary'
  | 'General & Regional';

export type QuestionType =
  | 'Anatomical Identification'
  | 'Structure & Function'
  | 'Anatomical Location'
  | 'Muscle Origin & Insertion'
  | 'Innervation & Blood Supply'
  | 'Clinical Anatomy'
  | 'Physiology'
  | 'Histology & Embryology'
  | 'Multiple Choice';

export type VisualStyle =
  | 'Realistic 3D Medical'
  | 'Textbook Illustration'
  | 'Clean Anatomical Diagram'
  | 'Dark Background Highlight'
  | 'Isolated Structure'
  | 'Cross Section'
  | 'Radiology Inspired'
  | 'Infographic';

export interface Flashcard {
  id: string;
  deckId: string;
  title: string;
  topic: string;
  bodySystem: BodySystem;
  anatomicalRegion?: string;
  category?: string;
  difficulty: DifficultyLevel;
  questionType?: QuestionType;
  question: string;
  answer: string;
  explanation: string;
  anatomicalLocation?: string;
  primaryFunction?: string;
  origin?: string;
  insertion?: string;
  action?: string;
  innervation?: string;
  bloodSupply?: string;
  clinicalRelevance?: string;
  mnemonic?: string;
  imagePrompt?: string;
  imageUrl?: string;
  imageAltText?: string;
  imageSource?: string;
  imageLicense?: string;
  illustrationStyle?: VisualStyle;
  anatomicalStructureId?: string;
  references?: string[];
  tags: string[];
  reviewStatus: 'Draft' | 'AI Generated' | 'Under Review' | 'Approved' | 'Published';
  createdAt: string;
  updatedAt: string;

  // Spaced Repetition fields (FSRS)
  fsrsState?: {
    stability: number;
    difficulty: number;
    elapsedDays: number;
    scheduledDays: number;
    reps: number;
    lapses: number;
    state: 'New' | 'Learning' | 'Review' | 'Relearning';
    lastReview?: string;
    nextReview?: string;
  };
}

export interface Deck {
  id: string;
  title: string;
  description: string;
  topic: string;
  bodySystem: BodySystem;
  difficulty: DifficultyLevel;
  cardCount: number;
  cards: Flashcard[];
  isPublic: boolean;
  authorId: string;
  authorName: string;
  rating?: number;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  coverImageUrl?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'Student' | 'Educator' | 'Content Reviewer' | 'Administrator';
  profileImage?: string;
  plan: 'Free' | 'Pro' | 'Creator' | 'Institutional';
  generationQuotaUsed: number;
  generationQuotaLimit: number;
  streakDays: number;
  lastActiveDate: string;
  createdAt: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
  structureId?: string;
  relatedFlashcardId?: string;
  questionType: 'multiple-choice' | 'true-false' | 'fill-in-blank';
}

export interface Quiz {
  id: string;
  title: string;
  topic: string;
  bodySystem: BodySystem;
  difficulty: DifficultyLevel;
  questions: QuizQuestion[];
  timeLimitSeconds?: number;
  createdAt: string;
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  userId: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  answers: {
    questionId: string;
    selectedOption: number | string;
    isCorrect: boolean;
  }[];
  completedAt: string;
}

export interface AnatomyStructure {
  id: string;
  name: string;
  latinName?: string;
  system: BodySystem;
  region: string;
  description: string;
  location: string;
  primaryFunction: string;
  clinicalSignificance: string;
  innervation?: string;
  bloodSupply?: string;
  origin?: string;
  insertion?: string;
  action?: string;
  imageUrl?: string;
  model3dPath?: string;
  relatedFlashcardCount?: number;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  authorRole: string;
  publishedAt: string;
  readTime: string;
  imageUrl: string;
  tags: string[];
  references: { title: string; authors: string; year: number }[];
  topicToGenerate?: string;
  status: 'Draft' | 'Under Review' | 'Approved' | 'Published';
}

export interface TutorMessage {
  id: string;
  sender: 'user' | 'tutor';
  text: string;
  timestamp: string;
  suggestedCards?: Partial<Flashcard>[];
  citations?: string[];
}

export interface GeneratorConfig {
  topic: string;
  bodySystem: BodySystem;
  anatomicalRegion: string;
  cardCount: number;
  difficulty: DifficultyLevel;
  targetAudience: string;
  questionFormat: QuestionType;
  language: string;
  generateIllustrations: boolean;
  includeClinicalRelevance: boolean;
  includeMnemonics: boolean;
  includeReferences: boolean;
  visualStyle: VisualStyle;
}

export interface StudioConfig {
  theme: 'Medical' | 'Minimalist' | 'Dark Anatomy' | 'Social Media' | 'Clinical';
  fontFamily: string;
  fontSize: 'small' | 'medium' | 'large' | 'extra-large';
  textColor: string;
  backgroundColor: string;
  accentColor: string;
  showWatermark: boolean;
  watermarkText: string;
  logoUrl?: string;
  layoutRatio: '1:1' | '3:4' | '9:16' | '16:9';
}

export interface VideoConfig {
  deckId: string;
  durationSeconds: 15 | 30 | 45 | 60 | 90;
  layout: '9:16 Vertical';
  showCountdown: boolean;
  enableVoiceOver: boolean;
  enableSubtitles: boolean;
  brandColor: string;
  watermark: string;
}

export interface DailyChallenge {
  id: string;
  date: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  structureName: string;
  imageUrl: string;
  points: number;
}
