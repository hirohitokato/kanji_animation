import React from 'react';

interface AnimationControlsProps {
  progress: number;
  isPlaying: boolean;
  onProgressChange: (value: number) => void;
  onTogglePlay: () => void;
}

export function AnimationControls({
  progress,
  isPlaying,
  onProgressChange,
  onTogglePlay,
}: AnimationControlsProps) {
  return (
    <div className="controls">
      <input
        type="range"
        className="progress-slider"
        min={0}
        max={1000}
        value={Math.round(progress * 1000)}
        onChange={e => onProgressChange(Number(e.target.value) / 1000)}
        aria-label="書き順の再生位置"
        style={{ '--progress': progress } as React.CSSProperties}
      />
      <button
        className="play-btn"
        onClick={onTogglePlay}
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
