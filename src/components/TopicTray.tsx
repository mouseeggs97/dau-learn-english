import { ArrowLeft, Ear } from 'lucide-react';
import type { LearningCard, Topic } from '../types';
import { HoldToOpenButton } from './HoldToOpenButton';

interface TopicTrayProps {
  topic: Topic;
  showLabels: boolean;
  onBack: () => void;
  onSelectCard: (cardIndex: number) => void;
  onStartQuiz: () => void;
  onOpenParent: () => void;
}

export function TopicTray({
  topic,
  showLabels,
  onBack,
  onSelectCard,
  onStartQuiz,
  onOpenParent,
}: TopicTrayProps) {
  return (
    <>
      <header className="top-bar">
        <div className="top-bar-group">
          <button
            type="button"
            className="round-control"
            onClick={onBack}
            aria-label="Back to topics"
          >
            <ArrowLeft size={28} strokeWidth={2.4} />
          </button>
        </div>
        <div className="top-bar-group">
          <HoldToOpenButton onOpen={onOpenParent} />
        </div>
      </header>

      <main className="tray-stage">
        <div className="tray-grid" role="list" aria-label={topic.title}>
          {topic.cards.map((card: LearningCard, idx: number) => (
            <button
              key={card.id}
              type="button"
              role="listitem"
              className="card-tile"
              onClick={() => onSelectCard(idx)}
              aria-label={card.label}
            >
              <div className="card-tile-img">
                <img src={card.coverImage} alt={card.coverAlt} draggable={false} />
              </div>
              {showLabels && <span className="card-tile-label">{card.label}</span>}
            </button>
          ))}
        </div>

        <button type="button" className="show-me-pill" onClick={onStartQuiz}>
          <Ear size={24} strokeWidth={2.4} />
          <span>Show me!</span>
        </button>
      </main>
    </>
  );
}
