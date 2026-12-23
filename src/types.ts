export interface PhraseAudio {
  /** English phrase used for optional on-screen label and Web Speech fallback */
  text: string;
  /** Optional path to recorded human/natural MP3 voice clip (e.g. /audio/cat-sleep-1.mp3) */
  audioUrl?: string;
}

export type PronunciationMode = 'hidden' | 'ipa' | 'vi';

export interface ParentMomentNote {
  /** IPA pronunciation of the key word/chunk for parents (e.g. "/kæt/", "/sliːp/") */
  ipa?: string;
  /** Easy Vietnamese-friendly pronunciation hint with soft ending-sound cues */
  viPronounce?: string;
  tap1Vi: string;
  tap2Vi: string;
  /** Short 5-second movement/pretend game (TPR) to do right beside the child */
  tprTipVi: string;
  /** Warm answer for "Sao thế?" and real-life phrase tip */
  realLifeTipVi: string;
}

export interface MomentItem {
  id: string;
  image: string;
  alt: string;
  tap1: PhraseAudio;
  tap2: PhraseAudio;
  parentNote: ParentMomentNote;
}

export interface QuizPrompt {
  momentId: string;
  question: PhraseAudio;
  praise: PhraseAudio;
  retryHint: PhraseAudio;
}

export interface LearningCard {
  id: string;
  topicId: string;
  label: string;
  coverImage: string;
  coverAlt: string;
  moments: MomentItem[];
  quizPrompts: QuizPrompt[];
}

export interface Topic {
  id: string;
  title: string;
  titleVi: string;
  coverImage: string;
  coverAlt: string;
  introSpeech: PhraseAudio;
  cards: LearningCard[];
}

export interface AppSettings {
  speechRate: 0.75 | 0.9;
  showLabels: boolean;
  pronunciationMode: PronunciationMode;
  quizChoices: 2 | 3;
}
