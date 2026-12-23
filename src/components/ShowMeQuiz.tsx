import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Volume2 } from 'lucide-react';
import type { MomentItem, QuizPrompt, Topic } from '../types';
import { playSoftWoodTap, speakPhrase } from '../services/audio';
import { HoldToOpenButton } from './HoldToOpenButton';

interface ShowMeQuizProps {
  topic: Topic;
  choicesCount: 2 | 3;
  speechRate: 0.75 | 0.9;
  showLabels: boolean;
  onBack: () => void;
  onOpenParent: () => void;
}

interface QuizRound {
  prompt: QuizPrompt;
  target: MomentItem;
  options: MomentItem[];
}

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildRounds(topic: Topic, choicesCount: 2 | 3): QuizRound[] {
  const allMoments = topic.cards.flatMap((c) => c.moments);
  const allPrompts = topic.cards.flatMap((c) => c.quizPrompts);
  const momentMap = new Map(allMoments.map((m) => [m.id, m]));

  const shuffledPrompts = shuffle(allPrompts);
  return shuffledPrompts
    .map((prompt) => {
      const target = momentMap.get(prompt.momentId);
      if (!target) return null;
      const distractors = shuffle(
        allMoments.filter((m) => m.id !== target.id && m.image !== target.image)
      ).slice(0, choicesCount - 1);
      return {
        prompt,
        target,
        options: shuffle([target, ...distractors]),
      };
    })
    .filter((r): r is QuizRound => r !== null);
}

export function ShowMeQuiz({
  topic,
  choicesCount,
  speechRate,
  showLabels,
  onBack,
  onOpenParent,
}: ShowMeQuizProps) {
  const rounds = useMemo(() => buildRounds(topic, choicesCount), [topic, choicesCount]);
  const [roundIdx, setRoundIdx] = useState(0);
  const [status, setStatus] = useState<'idle' | 'correct' | 'hint'>('idle');
  const [missedId, setMissedId] = useState<string | null>(null);
  const [locked, setLocked] = useState(false);
  const nextTimerRef = useRef<number | null>(null);

  const currentRound = rounds[roundIdx % rounds.length];

  useEffect(() => {
    setStatus('idle');
    setMissedId(null);
    setLocked(false);
    if (currentRound) {
      void speakPhrase(currentRound.prompt.question, speechRate);
    }
    return () => {
      if (nextTimerRef.current !== null) {
        window.clearTimeout(nextTimerRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roundIdx, currentRound?.prompt.question.text]);

  if (!currentRound) return null;

  const handleRepeat = () => {
    playSoftWoodTap();
    void speakPhrase(currentRound.prompt.question, speechRate);
  };

  const handlePick = (option: MomentItem) => {
    if (locked) return;
    playSoftWoodTap();

    if (option.id === currentRound.target.id) {
      setLocked(true);
      setStatus('correct');
      setMissedId(null);
      void speakPhrase(currentRound.prompt.praise, speechRate);
      nextTimerRef.current = window.setTimeout(() => {
        setRoundIdx((prev) => prev + 1);
      }, 1800);
      return;
    }

    // Gentle Montessori Control of Error: soft shake, slower hint, soft sage glow on target
    setMissedId(option.id);
    setStatus('hint');
    void speakPhrase(currentRound.prompt.retryHint, 0.72);
    window.setTimeout(() => {
      setMissedId((prev) => (prev === option.id ? null : prev));
    }, 360);
  };

  return (
    <>
      <header className="top-bar">
        <div className="top-bar-group">
          <button
            type="button"
            className="round-control"
            onClick={onBack}
            aria-label="Back to topic tray"
          >
            <ArrowLeft size={28} strokeWidth={2.4} />
          </button>
        </div>

        <button
          type="button"
          className="round-control round-control--quiz-speaker"
          onClick={handleRepeat}
          aria-label="Listen again"
        >
          <Volume2 size={32} strokeWidth={2.4} />
        </button>

        <div className="top-bar-group">
          <HoldToOpenButton onOpen={onOpenParent} />
        </div>
      </header>

      <main className="quiz-stage">
        {showLabels && <div className="quiz-caption">{currentRound.prompt.question.text}</div>}

        <div className={`quiz-grid quiz-grid--${choicesCount}`}>
          {currentRound.options.map((option) => {
            const isTarget = option.id === currentRound.target.id;
            const classes = [
              'quiz-choice',
              status === 'correct' && isTarget ? 'quiz-choice--correct' : '',
              status === 'hint' && isTarget ? 'quiz-choice--hint' : '',
              missedId === option.id ? 'quiz-choice--gentle-miss' : '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <button
                key={option.id}
                type="button"
                className={classes}
                onClick={() => handlePick(option)}
                aria-label={option.alt}
              >
                <div className="quiz-choice-img">
                  <img src={option.image} alt={option.alt} draggable={false} />
                </div>
              </button>
            );
          })}
        </div>
      </main>
    </>
  );
}
