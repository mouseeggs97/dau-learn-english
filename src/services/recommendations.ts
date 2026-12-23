import type { LearningCard, MomentItem, Topic } from '../types';

export interface RelatedLesson {
  topicId: string;
  topicTitle: string;
  cardIndex: number;
  momentIndex: number;
  card: LearningCard;
  moment: MomentItem;
  group: 'shared' | 'topic';
  sharedWord?: string;
  reasonVi: string;
  score: number;
}

/**
 * Core Montessori words repeated across topics (golden verbs + shared nouns).
 * Tokens are normalized so variants like "sleeping" -> "sleep", "drinking" -> "drink".
 */
const STOP_WORDS = new Set([
  'a',
  'an',
  'the',
  'is',
  'im',
  'i',
  'my',
  'to',
  'at',
  'in',
  'on',
  'go',
  'and',
  'some',
  'look',
  'time',
  'down',
  'red',
  'yellow',
  'clean',
  'who',
  'where',
  'find',
  'yes',
]);

const KEYWORD_ALIASES: Record<string, string> = {
  sleeping: 'sleep',
  drinking: 'drink',
  eating: 'eat',
  running: 'run',
  flying: 'fly',
  singing: 'sing',
  swimming: 'swim',
  peeling: 'peel',
  pouring: 'pour',
  washing: 'wash',
  hands: 'hand',
  reading: 'read',
  sitting: 'sit',
  kicking: 'kick',
  riding: 'ride',
  swinging: 'swing',
  building: 'build',
};

function normalizeToken(raw: string): string {
  const cleaned = raw.toLowerCase().replace(/[^a-z']/g, '').replace(/'/g, '');
  if (!cleaned) return '';
  return KEYWORD_ALIASES[cleaned] ?? cleaned;
}

function extractKeywords(text: string): string[] {
  const seen = new Set<string>();
  const tokens: string[] = [];

  for (const raw of text.split(/\s+/)) {
    const token = normalizeToken(raw);
    if (!token || STOP_WORDS.has(token) || seen.has(token)) continue;
    seen.add(token);
    tokens.push(token);
  }

  return tokens;
}

function getMomentKeywords(moment: MomentItem): string[] {
  const combined = `${moment.tap1.text} ${moment.tap2.text}`;
  return extractKeywords(combined);
}

function getSharedTokens(a: string[], b: string[]): string[] {
  const setB = new Set(b);
  return a.filter((token) => setB.has(token));
}

function capitalize(word: string): string {
  if (!word) return word;
  return word.charAt(0).toUpperCase() + word.slice(1);
}

export function getRelatedLessons(
  topics: Topic[],
  currentTopicId: string,
  currentCardId: string,
  currentMomentId?: string,
  limit = 6,
): RelatedLesson[] {
  const currentTopic = topics.find((t) => t.id === currentTopicId);
  const currentCard = currentTopic?.cards.find((c) => c.id === currentCardId);
  if (!currentTopic || !currentCard) return [];

  const activeMoment =
    currentCard.moments.find((m) => m.id === currentMomentId) ?? currentCard.moments[0];

  const activeMomentKeywords = activeMoment ? getMomentKeywords(activeMoment) : [];
  const cardKeywords = Array.from(
    new Set(currentCard.moments.flatMap((m) => getMomentKeywords(m))),
  );

  const candidates: RelatedLesson[] = [];

  for (const topic of topics) {
    topic.cards.forEach((card, cardIndex) => {
      if (topic.id === currentTopicId && card.id === currentCardId) {
        return;
      }

      const sameTopic = topic.id === currentTopicId;

      let bestMomentIndex = 0;
      let bestScore = sameTopic ? 3 : 0;
      let bestGroup: 'shared' | 'topic' = 'topic';
      let bestSharedWord: string | undefined;
      let bestReason = sameTopic ? `Cùng chủ đề ${topic.title}` : '';

      card.moments.forEach((moment, momentIndex) => {
        const momentKeywords = getMomentKeywords(moment);
        const sharedWithActive = getSharedTokens(activeMomentKeywords, momentKeywords);
        const sharedWithCard = getSharedTokens(cardKeywords, momentKeywords);

        let score = sameTopic ? 3 : 0;
        let group: 'shared' | 'topic' = 'topic';
        let sharedWord: string | undefined;
        let reason = sameTopic ? `Cùng chủ đề ${topic.title}` : '';

        if (sharedWithActive.length > 0) {
          score += 10 + (sharedWithActive.length - 1) * 3;
          group = 'shared';
          sharedWord = capitalize(sharedWithActive[0]);
          const display = sharedWithActive.slice(0, 2).join(' ');
          reason = `Cùng từ "${display}"`;
        } else if (sharedWithCard.length > 0) {
          score += 6 + (sharedWithCard.length - 1) * 2;
          group = 'shared';
          sharedWord = capitalize(sharedWithCard[0]);
          const display = sharedWithCard.slice(0, 2).join(' ');
          reason = `Cùng từ "${display}"`;
        }

        if (score > bestScore) {
          bestScore = score;
          bestMomentIndex = momentIndex;
          bestGroup = group;
          bestSharedWord = sharedWord;
          bestReason = reason;
        }
      });

      if (bestScore > 0) {
        candidates.push({
          topicId: topic.id,
          topicTitle: topic.title,
          cardIndex,
          momentIndex: bestMomentIndex,
          card,
          moment: card.moments[bestMomentIndex],
          group: bestGroup,
          sharedWord: bestSharedWord,
          reasonVi: bestReason,
          score: bestScore,
        });
      }
    });
  }

  candidates.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    const aCross = a.topicId !== currentTopicId ? 1 : 0;
    const bCross = b.topicId !== currentTopicId ? 1 : 0;
    return bCross - aCross;
  });

  return candidates.slice(0, limit);
}
