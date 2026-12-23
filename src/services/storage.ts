import type { AppSettings, PronunciationMode, Topic } from '../types';

export type AppScreen = 'shelf' | 'tray' | 'card' | 'quiz';

export interface NavState {
  screen: AppScreen;
  topicId: string | null;
  cardIndex: number;
  momentIndex: number;
}

const SETTINGS_KEY = 'little-words-settings-v3';
const NAV_KEY = 'little-words-nav-v1';

export const DEFAULT_SETTINGS: AppSettings = {
  speechRate: 0.75,
  showLabels: true,
  pronunciationMode: 'vi',
  quizChoices: 2,
};

export const DEFAULT_NAV: NavState = {
  screen: 'shelf',
  topicId: null,
  cardIndex: 0,
  momentIndex: 0,
};

function parsePronunciationMode(value: unknown): PronunciationMode | null {
  if (value === 'hidden' || value === 'ipa' || value === 'vi') return value;
  return null;
}

function parseScreen(value: string | null): AppScreen | null {
  if (value === 'shelf' || value === 'tray' || value === 'card' || value === 'quiz') {
    return value;
  }
  return null;
}

export function loadSettings(): AppSettings {
  let base: AppSettings = { ...DEFAULT_SETTINGS };
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AppSettings>;
      base = {
        speechRate: parsed.speechRate === 0.9 ? 0.9 : 0.75,
        showLabels: parsed.showLabels ?? true,
        pronunciationMode: parsePronunciationMode(parsed.pronunciationMode) ?? 'vi',
        quizChoices: parsed.quizChoices === 3 ? 3 : 2,
      };
    }
  } catch {
    // Ignore storage read restrictions
  }

  // URL params override stored settings when present
  const params = new URLSearchParams(window.location.search);
  const urlPron = parsePronunciationMode(params.get('pron'));
  const urlRate = params.get('rate');
  const urlLabels = params.get('labels');
  const urlQuiz = params.get('quiz');

  return {
    speechRate: urlRate === '0.9' ? 0.9 : urlRate === '0.75' ? 0.75 : base.speechRate,
    showLabels: urlLabels === '1' ? true : urlLabels === '0' ? false : base.showLabels,
    pronunciationMode: urlPron ?? base.pronunciationMode,
    quizChoices: urlQuiz === '3' ? 3 : urlQuiz === '2' ? 2 : base.quizChoices,
  };
}

export function saveSettings(settings: AppSettings): void {
  try {
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Ignore quota or private-browsing storage restrictions
  }
}

export function loadNavState(topics: Topic[]): NavState {
  const params = new URLSearchParams(window.location.search);
  const urlScreen = parseScreen(params.get('screen'));
  const urlTopicId = params.get('topic');
  const urlCardId = params.get('card');
  const urlMomentId = params.get('moment');

  if (urlScreen) {
    if (urlScreen === 'shelf' || !urlTopicId) {
      return { ...DEFAULT_NAV };
    }
    const topic = topics.find((t) => t.id === urlTopicId);
    if (!topic) return { ...DEFAULT_NAV };

    if (urlScreen === 'tray' || urlScreen === 'quiz') {
      return { screen: urlScreen, topicId: topic.id, cardIndex: 0, momentIndex: 0 };
    }

    const cardIdx = urlCardId ? topic.cards.findIndex((c) => c.id === urlCardId) : 0;
    const safeCardIdx = cardIdx >= 0 ? cardIdx : 0;
    const card = topic.cards[safeCardIdx];
    const momentIdx = urlMomentId ? card.moments.findIndex((m) => m.id === urlMomentId) : 0;
    const safeMomentIdx = momentIdx >= 0 ? momentIdx : 0;

    return {
      screen: 'card',
      topicId: topic.id,
      cardIndex: safeCardIdx,
      momentIndex: safeMomentIdx,
    };
  }

  // Fallback to last saved navigation state in localStorage
  try {
    const raw = window.localStorage.getItem(NAV_KEY);
    if (!raw) return { ...DEFAULT_NAV };
    const parsed = JSON.parse(raw) as Partial<NavState>;
    const savedScreen = parseScreen(parsed.screen ?? null);
    if (!savedScreen || savedScreen === 'shelf' || !parsed.topicId) {
      return { ...DEFAULT_NAV };
    }
    const topic = topics.find((t) => t.id === parsed.topicId);
    if (!topic) return { ...DEFAULT_NAV };

    if (savedScreen === 'tray' || savedScreen === 'quiz') {
      return { screen: savedScreen, topicId: topic.id, cardIndex: 0, momentIndex: 0 };
    }

    const safeCardIdx =
      typeof parsed.cardIndex === 'number' &&
      parsed.cardIndex >= 0 &&
      parsed.cardIndex < topic.cards.length
        ? parsed.cardIndex
        : 0;
    const card = topic.cards[safeCardIdx];
    const safeMomentIdx =
      typeof parsed.momentIndex === 'number' &&
      parsed.momentIndex >= 0 &&
      parsed.momentIndex < card.moments.length
        ? parsed.momentIndex
        : 0;

    return {
      screen: 'card',
      topicId: topic.id,
      cardIndex: safeCardIdx,
      momentIndex: safeMomentIdx,
    };
  } catch {
    return { ...DEFAULT_NAV };
  }
}

export function saveNavState(state: NavState): void {
  try {
    window.localStorage.setItem(NAV_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage write restrictions
  }
}

export function syncStateToUrl(topics: Topic[], nav: NavState, settings: AppSettings): void {
  try {
    const params = new URLSearchParams();
    params.set('screen', nav.screen);

    if (nav.screen !== 'shelf' && nav.topicId) {
      const topic = topics.find((t) => t.id === nav.topicId);
      if (topic) {
        params.set('topic', topic.id);
        if (nav.screen === 'card') {
          const card = topic.cards[nav.cardIndex] ?? topic.cards[0];
          if (card) {
            params.set('card', card.id);
            const moment = card.moments[nav.momentIndex] ?? card.moments[0];
            if (moment) {
              params.set('moment', moment.id);
            }
          }
        }
      }
    }

    params.set('pron', settings.pronunciationMode);
    params.set('rate', String(settings.speechRate));
    params.set('labels', settings.showLabels ? '1' : '0');
    params.set('quiz', String(settings.quizChoices));

    const nextUrl = `${window.location.pathname}?${params.toString()}${window.location.hash}`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (nextUrl !== currentUrl) {
      window.history.replaceState(null, '', nextUrl);
    }
  } catch {
    // Ignore History API restrictions
  }
}
