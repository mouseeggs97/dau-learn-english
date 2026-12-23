import { X } from 'lucide-react';
import type { RelatedLesson } from '../services/recommendations';
import { playSoftWoodTap } from '../services/audio';

interface RelatedLessonsDrawerProps {
  open: boolean;
  currentLabel: string;
  lessons: RelatedLesson[];
  onClose: () => void;
  onSelectLesson: (lesson: RelatedLesson) => void;
}

export function RelatedLessonsDrawer({
  open,
  currentLabel,
  lessons,
  onClose,
  onSelectLesson,
}: RelatedLessonsDrawerProps) {
  if (!open) return null;

  return (
    <div
      className="sheet-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Bài học liên quan"
      onClick={onClose}
    >
      <aside className="parent-sheet related-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-header">
          <div>
            <h2 className="sheet-title">Bài học liên quan</h2>
            <p className="related-subtitle">Gợi ý khi đang xem {currentLabel}</p>
          </div>
          <button
            type="button"
            className="round-control round-control--subtle"
            onClick={() => {
              playSoftWoodTap();
              onClose();
            }}
            aria-label="Đóng bài học liên quan"
          >
            <X size={24} strokeWidth={2.3} />
          </button>
        </div>

        <div className="related-list">
          {lessons.map((lesson) => (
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
                <div className="related-card-phrase">
                  {lesson.moment.tap1.text.replace(/\.$/, '')}
                </div>
                <span className="related-reason-badge">{lesson.reasonVi}</span>
              </div>
            </button>
          ))}
        </div>
      </aside>
    </div>
  );
}
