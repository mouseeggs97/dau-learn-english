import { useEffect, useRef, useState } from 'react';
import { Lock } from 'lucide-react';

interface HoldToOpenButtonProps {
  onOpen: () => void;
  holdMs?: number;
}

const CIRCUMFERENCE = 2 * Math.PI * 29;

export function HoldToOpenButton({ onOpen, holdMs = 950 }: HoldToOpenButtonProps) {
  const [progress, setProgress] = useState(0);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);
  const openedRef = useRef(false);

  const cancelHold = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    startRef.current = null;
    openedRef.current = false;
    setProgress(0);
  };

  useEffect(() => () => cancelHold(), []);

  const tick = (now: number) => {
    if (startRef.current === null) return;
    const elapsed = now - startRef.current;
    const ratio = Math.min(1, elapsed / holdMs);
    setProgress(ratio);

    if (ratio >= 1 && !openedRef.current) {
      openedRef.current = true;
      cancelHold();
      onOpen();
      return;
    }

    rafRef.current = requestAnimationFrame(tick);
  };

  const startHold = () => {
    if (rafRef.current !== null) return;
    openedRef.current = false;
    startRef.current = performance.now();
    rafRef.current = requestAnimationFrame(tick);
  };

  const dashOffset = CIRCUMFERENCE * (1 - progress);

  return (
    <div className="parent-hold-wrap">
      <button
        type="button"
        className="parent-hold-btn"
        aria-label="Hold 1 second to open Parent Guide"
        title="Giữ 1 giây để mở Góc Bố Mẹ"
        onPointerDown={startHold}
        onPointerUp={cancelHold}
        onPointerLeave={cancelHold}
        onPointerCancel={cancelHold}
        onContextMenu={(e) => e.preventDefault()}
      >
        <svg className="hold-ring" viewBox="0 0 64 64" aria-hidden="true">
          <circle
            cx="32"
            cy="32"
            r="29"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={dashOffset}
          />
        </svg>
        <Lock size={21} strokeWidth={2.2} />
      </button>
      <span className="parent-hold-hint" aria-hidden="true">Giữ 1s</span>
    </div>
  );
}
