import type { AppSettings, PronunciationMode } from '../types';

const STORAGE_KEY = 'little-words-settings-v3';

export const DEFAULT_SETTINGS: AppSettings = {
  speechRate: 0.75,
  showLabels: true,
  pronunciationMode: 'vi',
  quizChoices: 2,
};

function parsePronunciationMode(value: unknown): PronunciationMode {
  if (value === 'hidden' || value === 'ipa' || value === 'vi') return value;
  return 'vi';
}

export function loadSettings(): AppSettings {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw) as Partial<AppSettings>;
    return {
      speechRate: parsed.speechRate === 0.9 ? 0.9 : 0.75,
      showLabels: parsed.showLabels ?? true,
      pronunciationMode: parsePronunciationMode(parsed.pronunciationMode),
      quizChoices: parsed.quizChoices === 3 ? 3 : 2,
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings: AppSettings): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Ignore quota or private-browsing storage restrictions
  }
}
