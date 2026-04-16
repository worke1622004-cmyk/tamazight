
export interface TifinaghChar {
  char: string;
  name: string;
  pronunciation: string;
  latin: string;
}

export interface VocabularyItem {
  tamazight: string;
  arabic: string;
  category: string;
}

export interface DialogueLine {
  speaker: string;
  tamazight: string;
  latin: string;
  arabic: string;
}

export interface Conversation {
  id: string;
  title: string;
  icon: string;
  description: string;
  lines: DialogueLine[];
}

export type ViewState = 'home' | 'alphabet' | 'vocabulary' | 'conversations' | 'image-studio' | 'translator' | 'admin';

export interface ImageEditState {
  originalImage: string | null;
  editedImage: string | null;
  loading: boolean;
  error: string | null;
  prompt: string;
}
