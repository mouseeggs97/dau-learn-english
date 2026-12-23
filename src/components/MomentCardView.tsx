import { useEffect, useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, Turtle } from 'lucide-react';
import type { LearningCard, MomentItem, PronunciationMode } from '../types';
import { playSoftWoodTap, speakPhrase } from '../services/audio';
import { HoldToOpenButton } from './HoldToOpenButton';

interface MomentCardViewProps {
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
  onOpenParent: () => void;
}

export function MomentCardView({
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
  onOpenParent,
}: MomentCardViewProps) {
  const card = cards[cardIndex];
  const moment: MomentItem = card.moments[momentIndex] ?? card.moments[0];

  // Tap rhythm: 1 = short anchor chunk, 2 = full natural sentence matching the photo
  const [tapStep, setTapStep] = useState<1 | 2>(1);
  const [isPulsing, setIsPulsing] = useState(false);

  // Reset tap rhythm & speak tap 1 gently whenever photo/card changes
  useEffect(() => {
    setTapStep(1);
    setIsPulsing(true);
    const timer = window.setTimeout(() => setIsPulsing(false), 450);
    void speakPhrase(moment.tap1, speechRate);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [card.id, moment.id]);

  const handleHeroTap = () => {
    playSoftWoodTap();
    const nextStep: 1 | 2 = tapStep === 1 ? 2 : 1;
    setTapStep(nextStep);
    setIsPulsing(true);
    window.setTimeout(() => setIsPulsing(false), 420);
    const phrase = nextStep === 1 ? moment.tap1 : moment.tap2;
    void speakPhrase(phrase, speechRate);
  };

  const handleThumbTap = (idx: number) => {
    playSoftWoodTap();
    if (idx === momentIndex) {
      handleHeroTap();
      return;
    }
    onChangeMoment(idx);
  };

  const activeCaption = tapStep === 1 ? moment.tap1.text : moment.tap2.text;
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
            className="nav-arrow-btn"
            onClick={() => {
              playSoftWoodTap();
              onChangeCard(cardIndex - 1);
            }}
            disabled={cardIndex <= 0}
            aria-label="Previous card"
          >
            <ChevronLeft size={34} strokeWidth={2.4} />
          </button>

          <button
            type="button"
            className={`moment-hero-card ${isPulsing ? 'moment-hero-card--pulsing' : ''}`}
            onClick={handleHeroTap}
            aria-label={`Tap to hear ${activeCaption}`}
          >
            <div className="moment-hero-img-wrap">
              <img key={moment.image} src={moment.image} alt={moment.alt} draggable={false} />
              <div className="step-dots-badge" aria-hidden="true">
                <span className="step-dot step-dot--filled" />
                <span className={`step-dot ${tapStep === 2 ? 'step-dot--filled' : ''}`} />
              </div>
            </div>
          </button>

          <button
            type="button"
            className="nav-arrow-btn"
            onClick={() => {
              playSoftWoodTap();
              onChangeCard(cardIndex + 1);
            }}
            disabled={cardIndex >= cards.length - 1}
            aria-label="Next card"
          >
            <ChevronRight size={34} strokeWidth={2.4} />
          </button>
        </div>

        {showLabels && (
          <div className="optional-caption">
            <span>{activeCaption.replace(/\.$/, '')}</span>
            {tapStep === 1 && pronunciationHint && (
              <button
                type="button"
                className="caption-ipa caption-ipa--btn"
                onClick={() => {
                  playSoftWoodTap();
                  onCyclePronunciation();
                }}
                title="Chạm để đổi: Dễ đọc / IPA / Ẩn"
              >
                {pronunciationHint}
              </button>
            )}
          </div>
        )}

        <div className="thumb-strip" role="list" aria-label="Moments">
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
              <img src={item.image} alt={item.alt} draggable={false} />
            </button>
          ))}
        </div>
      </main>
    </>
  );
}
