import React from 'react';

interface AnimationControlsProps {
  progress: number;
  isPlaying: boolean;
  disabled?: boolean;
  onProgressChange: (value: number) => void;
  onTogglePlay: () => void;
}

export function AnimationControls({
  progress,
  isPlaying,
  disabled = false,
  onProgressChange,
  onTogglePlay,
}: AnimationControlsProps) {
  return (
    <div className="flex items-center gap-4">
      <input
        type="range"
        className="progress-slider flex-1"
        min={0}
        max={1000}
        value={Math.round(progress * 1000)}
        onChange={e => onProgressChange(Number(e.target.value) / 1000)}
        aria-label="書き順の再生位置"
        disabled={disabled}
        style={{ '--progress': progress } as React.CSSProperties}
      />
      <button
        className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 shadow-sm transition-all ${
          disabled
            ? 'bg-kana-border text-kana-muted opacity-50 cursor-not-allowed'
            : 'bg-kana-accent text-white hover:bg-[#4a78b4] active:scale-95'
        }`}
        onClick={onTogglePlay}
        disabled={disabled}
        aria-label={isPlaying ? '一時停止' : '再生'}
      >
        {isPlaying ? (
          // 一時停止アイコン
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
            <rect x="5" y="4" width="4" height="16" rx="1" />
            <rect x="15" y="4" width="4" height="16" rx="1" />
          </svg>
        ) : (
          // 再生アイコン
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
            <polygon points="5,3 19,12 5,21" />
          </svg>
        )}
      </button>
    </div>
  );
}
