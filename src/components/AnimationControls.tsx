import React from 'react';
import { MdPlayArrow, MdPause, MdSkipNext } from 'react-icons/md';
import { STROKE_COLORS } from '../constants/strokeColors';

interface AnimationControlsProps {
  progress: number;
  isPlaying: boolean;
  disabled?: boolean;
  strokeStartRatios?: number[];
  onProgressChange: (value: number) => void;
  onTogglePlay: () => void;
  onStepPlay: () => void;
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
  onStepPlay,
}: AnimationControlsProps) {
  const buttonClass = (isDisabled: boolean) =>
    `w-11 h-11 rounded-full flex items-center justify-center shrink-0 shadow-sm transition-all ${
      isDisabled
        ? 'bg-kana-border text-kana-muted opacity-50 cursor-not-allowed'
        : 'bg-kana-accent text-white hover:bg-[#4a78b4] active:scale-95'
    }`;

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
      {/* ボタングループ */}
      <div className="flex items-center gap-2">
        <button
          className={buttonClass(disabled)}
          onClick={onTogglePlay}
          disabled={disabled}
          aria-label={isPlaying ? '一時停止' : '再生'}
        >
          {isPlaying ? (
            <MdPause size={24} />
          ) : (
            <MdPlayArrow size={24} />
          )}
        </button>
        <button
          className={buttonClass(disabled || progress >= 1.0)}
          onClick={onStepPlay}
          disabled={disabled || progress >= 1.0}
          aria-label="次の画まで再生"
          title="次の画まで再生"
        >
          <MdSkipNext size={24} />
        </button>
      </div>
    </div>
  );
}
