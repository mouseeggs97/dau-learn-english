import { X } from 'lucide-react';
import type { Topic } from '../types';
import { playSoftWoodTap } from '../services/audio';

interface TopicSwitcherDrawerProps {
  open: boolean;
  topics: Topic[];
  currentTopicId: string;
  onClose: () => void;
  onSelectTopic: (topic: Topic) => void;
}

export function TopicSwitcherDrawer({
  open,
  topics,
  currentTopicId,
  onClose,
  onSelectTopic,
}: TopicSwitcherDrawerProps) {
  if (!open) return null;

  const otherTopics = topics.filter((t) => t.id !== currentTopicId);

  return (
    <div
      className="sheet-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Chủ đề khác"
      onClick={onClose}
    >
      <aside className="parent-sheet related-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-header">
          <div>
            <h2 className="sheet-title">Chủ đề khác</h2>
            <p className="related-subtitle">Chọn chủ đề để chơi tiếp</p>
          </div>
          <button
            type="button"
            className="round-control round-control--subtle"
            onClick={() => {
              playSoftWoodTap();
              onClose();
            }}
            aria-label="Đóng Chủ đề khác"
          >
            <X size={24} strokeWidth={2.3} />
          </button>
        </div>

        <div className="related-list">
          {otherTopics.map((topic) => (
            <button
              key={topic.id}
              type="button"
              className="related-card"
              onClick={() => {
                playSoftWoodTap();
                onSelectTopic(topic);
              }}
            >
              <div className="related-card-img">
                <img src={topic.coverImage} alt={topic.coverAlt} draggable={false} />
              </div>
              <div className="related-card-body">
                <div className="related-card-title">{topic.title}</div>
                <div className="related-card-phrase">{topic.titleVi}</div>
                <span className="related-reason-badge">{topic.cards.length} thẻ học</span>
              </div>
            </button>
          ))}
        </div>
      </aside>
    </div>
  );
}
