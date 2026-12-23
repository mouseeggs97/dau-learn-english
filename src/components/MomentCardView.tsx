import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, Grid2x2, Layers, Turtle, Volume2 } from 'lucide-react';
import type { LearningCard, MomentItem, PronunciationMode, Topic } from '../types';
import { playSoftWoodTap, speakPhrase } from '../services/audio';
import {
  getRelatedLessons,
  type RelatedLesson,
} from '../services/recommendations';
import { HoldToOpenButton } from './HoldToOpenButton';
import { RelatedLessonsDrawer } from './RelatedLessonsDrawer';
import { TopicSwitcherDrawer } from './TopicSwitcherDrawer';

interface MomentCardViewProps {
  allTopics: Topic[];
  topicId: string;
  cards: LearningCard[];
  cardIndex: number;
  momentIndex: number;
  speechRate: 0.75 | 0.9;
  showLabels: boolean;
  pronunciationMode: PronunciationMode;
  onToggleSlowMode: () => void;
  onCyclePronunciation: () => void;
  onBack: () => void;
  onChangeCard: (newIndex: number) => void;
  onChangeMoment: (newIndex: number) => void;
  onSelectRelated: (topicId: string, cardIndex: number, momentIndex: number) => void;
  onOpenParent: () => void;
}

export function MomentCardView({
  allTopics,
  topicId,
  cards,
  cardIndex,
  momentIndex,
  speechRate,
  showLabels,
  pronunciationMode,
  onToggleSlowMode,
  onCyclePronunciation,
  onBack,
  onChangeCard,
  onChangeMoment,
  onSelectRelated,
  onOpenParent,
}: MomentCardViewProps) {
  const card = cards[cardIndex];
  const prevIndex = cards.length > 1 ? (cardIndex - 1 + cards.length) % cards.length : -1;
  const nextIndex = cards.length > 1 ? (cardIndex + 1) % cards.length : -1;
  const prevCard = prevIndex >= 0 ? cards[prevIndex] : null;
  const nextCard = nextIndex >= 0 ? cards[nextIndex] : null;
  const currentTopicTitle = allTopics.find((t) => t.id === topicId)?.title ?? '';
  const moment: MomentItem = card.moments[momentIndex] ?? card.moments[0];

  // Track which phrase line was played most recently for gentle visual highlight
  const [activeLine, setActiveLine] = useState<1 | 2>(1);
  const [isPulsing, setIsPulsing] = useState(false);
  const [relatedOpen, setRelatedOpen] = useState(false);
  const [topicsOpen, setTopicsOpen] = useState(false);

  const relatedLessons = useMemo(
    () => getRelatedLessons(allTopics, topicId, card.id, moment.id, 6),
    [allTopics, topicId, card.id, moment.id],
  );

  const handleSelectRelatedLesson = (lesson: RelatedLesson) => {
    setRelatedOpen(false);
    onSelectRelated(lesson.topicId, lesson.cardIndex, lesson.momentIndex);
  };

  const handleSelectOtherTopic = (topic: Topic) => {
    setTopicsOpen(false);
    onSelectRelated(topic.id, 0, 0);
  };

  // Reset highlight & speak primary word gently whenever photo/card changes
  useEffect(() => {
    setActiveLine(1);
    setIsPulsing(true);
    const timer = window.setTimeout(() => setIsPulsing(false), 450);
    void speakPhrase(moment.tap1, speechRate);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [card.id, moment.id]);

  const handlePlayLine = (line: 1 | 2) => {
    playSoftWoodTap();
    setActiveLine(line);
    setIsPulsing(true);
    window.setTimeout(() => setIsPulsing(false), 420);
    void speakPhrase(line === 1 ? moment.tap1 : moment.tap2, speechRate);
  };

  const handleHeroTap = () => {
    handlePlayLine(activeLine);
  };

  const handleThumbTap = (idx: number) => {
    playSoftWoodTap();
    if (idx === momentIndex) {
      handleHeroTap();
      return;
    }
    onChangeMoment(idx);
  };

  const primaryText = moment.tap1.text.replace(/\.$/, '');
  const sentenceText = moment.tap2.text;
  const pronunciationHint =
    pronunciationMode === 'ipa'
      ? moment.parentNote.ipa
      : pronunciationMode === 'vi'
        ? moment.parentNote.viPronounce
        : undefined;

  const pronunciationLabel =
    pronunciationMode === 'vi' ? 'Dễ đọc' : pronunciationMode === 'ipa' ? 'IPA' : 'Ẩn âm';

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

        <div className="top-bar-group">
          {showLabels && (
            <button
              type="button"
              className="pronounce-toggle-pill"
              onClick={() => {
                playSoftWoodTap();
                onCyclePronunciation();
              }}
              aria-label={`Chế độ phiên âm: ${pronunciationLabel}. Chạm để đổi`}
              title="Chạm để đổi: Dễ đọc / IPA / Ẩn"
            >
              {pronunciationLabel}
            </button>
          )}
          <button
            type="button"
            className={`round-control round-control--subtle ${speechRate === 0.75 ? 'round-control--active' : ''}`}
            onClick={() => {
              playSoftWoodTap();
              onToggleSlowMode();
            }}
            aria-label={speechRate === 0.75 ? 'Slow voice on' : 'Normal voice on'}
            title={speechRate === 0.75 ? 'Đang đọc chậm (0.75x)' : 'Đang đọc vừa (0.9x)'}
          >
            <Turtle size={24} strokeWidth={2.2} />
          </button>
          <HoldToOpenButton onOpen={onOpenParent} />
        </div>
      </header>

      <main className="moment-stage">
        <div className="moment-main-row">
          <button
            type="button"
            className={`moment-hero-card ${isPulsing ? 'moment-hero-card--pulsing' : ''}`}
            onClick={handleHeroTap}
            aria-label={`Tap to hear ${activeLine === 1 ? primaryText : sentenceText}`}
          >
            <div className="moment-hero-img-wrap">
              <img key={moment.image} src={moment.image} alt={moment.alt} draggable={false} />
            </div>
          </button>
        </div>

        <div className="moment-controls-panel">
          {showLabels && (
            <div className="phrase-lines">
              <div
                className={`phrase-line phrase-line--primary ${activeLine === 1 ? 'phrase-line--active' : ''}`}
                onClick={() => handlePlayLine(1)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handlePlayLine(1);
                  }
                }}
              >
                <button
                  type="button"
                  className="phrase-play-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePlayLine(1);
                  }}
                  aria-label={`Phát lại ${primaryText}`}
                >
                  <Volume2 size={16} strokeWidth={2.3} />
                </button>
                <span className="phrase-text">{primaryText}</span>
                {pronunciationHint && (
                  <span className="caption-ipa">{pronunciationHint}</span>
                )}
              </div>

              <div
                className={`phrase-line phrase-line--sentence ${activeLine === 2 ? 'phrase-line--active' : ''}`}
                onClick={() => handlePlayLine(2)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handlePlayLine(2);
                  }
                }}
              >
                <button
                  type="button"
                  className="phrase-play-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePlayLine(2);
                  }}
                  aria-label={`Phát lại ${sentenceText}`}
                >
                  <Volume2 size={16} strokeWidth={2.3} />
                </button>
                <span className="phrase-text">{sentenceText}</span>
              </div>
            </div>
          )}

          <div className="thumb-strip" role="list" aria-label={`Các hành động của ${card.label}`}>
            {card.moments.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="listitem"
                className={`thumb-btn ${idx === momentIndex ? 'thumb-btn--active' : ''}`}
                onClick={() => handleThumbTap(idx)}
                aria-label={item.alt}
                aria-current={idx === momentIndex ? 'true' : undefined}
              >
                <div className="thumb-img-box">
                  <img src={item.image} alt={item.alt} draggable={false} />
                </div>
                {showLabels && (
                  <span className="thumb-label">{item.tap1.text.replace(/\.$/, '')}</span>
                )}
              </button>
            ))}
          </div>

          <nav className="card-switcher-bar" aria-label={`Chuyển thẻ trong ${currentTopicTitle}`}>
            {prevCard && (
              <button
                type="button"
                className="card-switch-btn"
                onClick={() => {
                  playSoftWoodTap();
                  onChangeCard(prevIndex);
                }}
                aria-label={`Quay lại ${prevCard.label}`}
              >
                <ChevronLeft size={18} strokeWidth={2.5} />
                <img src={prevCard.coverImage} alt={prevCard.coverAlt} draggable={false} />
                <span className="card-switch-label">{prevCard.label}</span>
              </button>
            )}

            {nextCard && (
              <button
                type="button"
                className="card-switch-btn"
                onClick={() => {
                  playSoftWoodTap();
                  onChangeCard(nextIndex);
                }}
                aria-label={`Sang thẻ ${nextCard.label}`}
              >
                <img src={nextCard.coverImage} alt={nextCard.coverAlt} draggable={false} />
                <span className="card-switch-label">{nextCard.label}</span>
                <ChevronRight size={18} strokeWidth={2.5} />
              </button>
            )}

            <div className="secondary-actions-row">
              {relatedLessons.length > 0 && (
                <button
                  type="button"
                  className="more-lessons-btn"
                  onClick={() => {
                    playSoftWoodTap();
                    setRelatedOpen(true);
                  }}
                  aria-label="Mở bài học liên quan"
                  title="Xem bài học liên quan"
                >
                  <Layers size={15} strokeWidth={2.2} />
                  <span>Liên quan</span>
                </button>
              )}

              <button
                type="button"
                className="more-lessons-btn"
                onClick={() => {
                  playSoftWoodTap();
                  setTopicsOpen(true);
                }}
                aria-label="Chọn chủ đề khác"
                title="Chọn chủ đề khác"
              >
                <Grid2x2 size={15} strokeWidth={2.2} />
                <span>Chủ đề khác</span>
              </button>
            </div>
          </nav>
        </div>
      </main>

      <RelatedLessonsDrawer
        open={relatedOpen}
        currentLabel={card.label}
        currentTopicTitle={currentTopicTitle}
        lessons={relatedLessons}
        onClose={() => setRelatedOpen(false)}
        onSelectLesson={handleSelectRelatedLesson}
      />

      <TopicSwitcherDrawer
        open={topicsOpen}
        topics={allTopics}
        currentTopicId={topicId}
        onClose={() => setTopicsOpen(false)}
        onSelectTopic={handleSelectOtherTopic}
      />
    </>
  );
}
