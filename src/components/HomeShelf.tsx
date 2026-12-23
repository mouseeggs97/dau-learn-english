import type { Topic } from '../types';
import { HoldToOpenButton } from './HoldToOpenButton';

interface HomeShelfProps {
  topics: Topic[];
  onSelectTopic: (topic: Topic) => void;
  onOpenParent: () => void;
}

export function HomeShelf({ topics, onSelectTopic, onOpenParent }: HomeShelfProps) {
  return (
    <>
      <header className="top-bar">
        <div className="top-bar-group" aria-hidden="true" />
        <div className="top-bar-group">
          <HoldToOpenButton onOpen={onOpenParent} />
        </div>
      </header>

      <main className="shelf-stage">
        <div className="shelf-grid" role="list" aria-label="Topics">
          {topics.map((topic) => (
            <button
              key={topic.id}
              type="button"
              role="listitem"
              className="photo-tray"
              onClick={() => onSelectTopic(topic)}
              aria-label={topic.title}
            >
              <div className="photo-tray-img-wrap">
                <img src={topic.coverImage} alt={topic.coverAlt} draggable={false} />
              </div>
              <span className="photo-tray-label">{topic.title}</span>
            </button>
          ))}
        </div>
      </main>
    </>
  );
}
