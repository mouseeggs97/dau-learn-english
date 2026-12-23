import { X } from 'lucide-react';
import type { RelatedLesson } from '../services/recommendations';
import { playSoftWoodTap } from '../services/audio';

interface RelatedLessonsDrawerProps {
  open: boolean;
  currentLabel: string;
  currentTopicTitle: string;
  lessons: RelatedLesson[];
  onClose: () => void;
  onSelectLesson: (lesson: RelatedLesson) => void;
}

export function RelatedLessonsDrawer({
  open,
  currentLabel,
  currentTopicTitle,
  lessons,
  onClose,
  onSelectLesson,
}: RelatedLessonsDrawerProps) {
  if (!open) return null;

  const sharedLessons = lessons.filter((l) => l.group === 'shared');
  const topicLessons = lessons.filter((l) => l.group === 'topic');

  const renderCard = (lesson: RelatedLesson) => (
    <button
      key={`${lesson.topicId}-${lesson.card.id}`}
      type="button"
      className="related-card"
      onClick={() => {
        playSoftWoodTap();
        onSelectLesson(lesson);
      }}
    >
      <div className="related-card-img">
        <img src={lesson.moment.image} alt={lesson.moment.alt} draggable={false} />
      </div>
      <div className="related-card-body">
        <div className="related-card-title">{lesson.card.label}</div>
        <div className="related-card-phrase">{lesson.moment.tap1.text.replace(/\.$/, '')}</div>
        <span className="related-reason-badge">{lesson.reasonVi}</span>
      </div>
    </button>
  );

  return (
    <div
      className="sheet-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Liên quan"
      onClick={onClose}
    >
      <aside className="parent-sheet related-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-header">
          <div>
            <h2 className="sheet-title">Liên quan</h2>
            <p className="related-subtitle">Từ thẻ {currentLabel}</p>
          </div>
          <button
            type="button"
            className="round-control round-control--subtle"
            onClick={() => {
              playSoftWoodTap();
              onClose();
            }}
            aria-label="Đóng Liên quan"
          >
            <X size={24} strokeWidth={2.3} />
          </button>
        </div>

        {sharedLessons.length > 0 && (
          <section className="related-section">
            <h3 className="related-section-title">Cùng từ / hành động</h3>
            <div className="related-list">{sharedLessons.map(renderCard)}</div>
          </section>
        )}

        {topicLessons.length > 0 && (
          <section className="related-section">
            <h3 className="related-section-title">Cùng chủ đề {currentTopicTitle}</h3>
            <div className="related-list">{topicLessons.map(renderCard)}</div>
          </section>
        )}
      </aside>
    </div>
  );
}
