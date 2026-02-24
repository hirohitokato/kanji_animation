import React from 'react';
import { STROKE_COLORS } from '../constants/strokeColors';

interface AnimationControlsProps {
  progress: number;
  isPlaying: boolean;
  disabled?: boolean;
  strokeStartRatios?: number[];
  onProgressChange: (value: number) => void;
  onTogglePlay: () => void;
}

function PinIcon({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 12 18" width="10" height="15" aria-hidden="true">
      <circle cx="6" cy="6" r="5" fill={color} />
      <path d="M3,10 L6,17 L9,10 Z" fill={color} />
      <circle cx="6" cy="6" r="2" fill="white" />
    </svg>
  );
}

export function AnimationControls({
  progress,
  isPlaying,
  disabled = false,
  strokeStartRatios,
  onProgressChange,
  onTogglePlay,
}: AnimationControlsProps) {
  return (
    <div className="flex items-center gap-4">
      <div className="relative flex-1">
        {/* ピン行（各画の開始位置） */}
        {strokeStartRatios && strokeStartRatios.length > 0 && (
          <div className="relative h-7 mb-1">
            {strokeStartRatios.map((ratio, i) => (
              <button
                key={i}
                className="absolute flex flex-col items-center -translate-x-1/2 hover:scale-110 transition-transform"
                style={{ left: `calc(10px + ${ratio} * (100% - 20px))` }}
                onClick={() => onProgressChange(ratio)}
                title={`${i + 1}画目`}
                aria-label={`${i + 1}画目の開始位置へジャンプ`}
              >
                <span
                  className="text-[9px] font-bold leading-none mb-0.5"
                  style={{ color: STROKE_COLORS[i % STROKE_COLORS.length] }}
                >
                  {i + 1}
                </span>
                <PinIcon color={STROKE_COLORS[i % STROKE_COLORS.length]} />
              </button>
            ))}
          </div>
        )}
        {/* ピンがない場合のスペーサー */}
        {(!strokeStartRatios || strokeStartRatios.length === 0) && (
          <div className="h-7 mb-1" />
        )}
        <input
          type="range"
          className="progress-slider w-full"
          min={0}
          max={1000}
          value={Math.round(progress * 1000)}
          onChange={e => onProgressChange(Number(e.target.value) / 1000)}
          aria-label="書き順の再生位置"
          disabled={disabled}
          style={{ '--progress': progress } as React.CSSProperties}
        />
      </div>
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
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
            <rect x="5" y="4" width="4" height="16" rx="1" />
            <rect x="15" y="4" width="4" height="16" rx="1" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
            <polygon points="5,3 19,12 5,21" />
          </svg>
        )}
      </button>
    </div>
  );
}
