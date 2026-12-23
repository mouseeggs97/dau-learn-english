import { X } from 'lucide-react';
import type { AppSettings, MomentItem } from '../types';

interface ParentGuideSheetProps {
  open: boolean;
  onClose: () => void;
  settings: AppSettings;
  onChangeSettings: (next: AppSettings) => void;
  activeMoment?: MomentItem | null;
}

export function ParentGuideSheet({
  open,
  onClose,
  settings,
  onChangeSettings,
  activeMoment,
}: ParentGuideSheetProps) {
  if (!open) return null;

  return (
    <div
      className="sheet-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Góc Bố Mẹ"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="parent-sheet">
        <div className="sheet-header">
          <h2 className="sheet-title">Góc Bố Mẹ</h2>
          <button
            type="button"
            className="round-control round-control--subtle"
            onClick={onClose}
            aria-label="Đóng Góc Bố Mẹ"
          >
            <X size={22} />
          </button>
        </div>

        {activeMoment ? (
          <>
            <div className="guide-block">
              <span className="guide-label">Nghĩa tiếng Việt (2 nhịp chạm)</span>
              <div className="guide-row">
                <strong>Nhịp 1:</strong> “{activeMoment.tap1.text.replace(/\.$/, '')}”
                {activeMoment.parentNote.ipa && (
                  <span className="guide-ipa"> {activeMoment.parentNote.ipa}</span>
                )}
                {activeMoment.parentNote.viPronounce && (
                  <span className="guide-ipa"> {activeMoment.parentNote.viPronounce}</span>
                )}{' '}
                — {activeMoment.parentNote.tap1Vi}
              </div>
              <div className="guide-row">
                <strong>Nhịp 2:</strong> “{activeMoment.tap2.text}” — {activeMoment.parentNote.tap2Vi}
              </div>
            </div>

            <div className="guide-block">
              <span className="guide-label">Chơi cùng bé (5 giây)</span>
              <div className="guide-row">{activeMoment.parentNote.tprTipVi}</div>
            </div>

            <div className="guide-block">
              <span className="guide-label">Khi bé hỏi “Sao thế?” &amp; ngoài đời</span>
              <div className="guide-row">{activeMoment.parentNote.realLifeTipVi}</div>
            </div>
          </>
        ) : (
          <div className="guide-block">
            <span className="guide-label">Cách chơi cùng bé mỗi ngày</span>
            <div className="guide-row">
              <strong>1. Để bé tự chọn:</strong> Bé tò mò ảnh nào thì chạm ảnh đó, nghe 10 lần cũng được.
            </div>
            <div className="guide-row">
              <strong>2. Không kiểm tra:</strong> Tránh hỏi “Từ này là gì?”. Chỉ cười, nghe cùng và làm động tác giả vờ.
            </div>
            <div className="guide-row">
              <strong>3. Mang 1 cụm ra đời thật:</strong> Ví dụ tối ngủ thì thầm “Shh! Sleeping!”, uống sữa nói “Drink milk!”.
            </div>
          </div>
        )}

        <div className="guide-block">
          <span className="guide-label">Cài đặt</span>

          <div className="setting-group">
            <span className="setting-label">Tốc độ giọng đọc</span>
            <div className="segmented">
              <button
                type="button"
                className={`segmented-btn ${settings.speechRate === 0.75 ? 'segmented-btn--active' : ''}`}
                onClick={() => onChangeSettings({ ...settings, speechRate: 0.75 })}
              >
                Chậm (0.75x)
              </button>
              <button
                type="button"
                className={`segmented-btn ${settings.speechRate === 0.9 ? 'segmented-btn--active' : ''}`}
                onClick={() => onChangeSettings({ ...settings, speechRate: 0.9 })}
              >
                Vừa (0.9x)
              </button>
            </div>
          </div>

          <div className="setting-group">
            <span className="setting-label">Chữ tiếng Anh trên thẻ ảnh</span>
            <div className="segmented">
              <button
                type="button"
                className={`segmented-btn ${settings.showLabels ? 'segmented-btn--active' : ''}`}
                onClick={() => onChangeSettings({ ...settings, showLabels: true })}
              >
                Hiện chữ
              </button>
              <button
                type="button"
                className={`segmented-btn ${!settings.showLabels ? 'segmented-btn--active' : ''}`}
                onClick={() => onChangeSettings({ ...settings, showLabels: false })}
              >
                Ẩn chữ
              </button>
            </div>
          </div>

          <div className="setting-group">
            <span className="setting-label">Gợi ý phát âm cạnh từ</span>
            <div className="segmented segmented--3">
              <button
                type="button"
                className={`segmented-btn ${settings.pronunciationMode === 'vi' ? 'segmented-btn--active' : ''}`}
                onClick={() => onChangeSettings({ ...settings, pronunciationMode: 'vi' })}
              >
                Dễ đọc
              </button>
              <button
                type="button"
                className={`segmented-btn ${settings.pronunciationMode === 'ipa' ? 'segmented-btn--active' : ''}`}
                onClick={() => onChangeSettings({ ...settings, pronunciationMode: 'ipa' })}
              >
                IPA
              </button>
              <button
                type="button"
                className={`segmented-btn ${settings.pronunciationMode === 'hidden' ? 'segmented-btn--active' : ''}`}
                onClick={() => onChangeSettings({ ...settings, pronunciationMode: 'hidden' })}
              >
                Ẩn
              </button>
            </div>
            <span className="setting-hint">Âm trong ngoặc bật nhẹ hơi cuối. Bấm ảnh để nghe giọng mẫu chuẩn nhất.</span>
          </div>

          <div className="setting-group">
            <span className="setting-label">Số ảnh trong “Show me!”</span>
            <div className="segmented">
              <button
                type="button"
                className={`segmented-btn ${settings.quizChoices === 2 ? 'segmented-btn--active' : ''}`}
                onClick={() => onChangeSettings({ ...settings, quizChoices: 2 })}
              >
                2 ảnh (Dễ)
              </button>
              <button
                type="button"
                className={`segmented-btn ${settings.quizChoices === 3 ? 'segmented-btn--active' : ''}`}
                onClick={() => onChangeSettings({ ...settings, quizChoices: 3 })}
              >
                3 ảnh (Vừa)
              </button>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
