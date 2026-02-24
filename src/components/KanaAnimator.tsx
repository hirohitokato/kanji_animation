import { useEffect, useLayoutEffect, useState, useRef } from 'react';
import type { KanaChar } from '../data/kanaData';
import { useSvgStrokes } from '../hooks/useSvgStrokes';
import { STROKE_COLORS, getStrokeColor } from '../constants/strokeColors';

interface KanaAnimatorProps {
  kanaChar: KanaChar | null;
  progress: number;
  onStrokeStartRatios?: (ratios: number[]) => void;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

// 書き取り枠（外枠グレー + 十字点線ブルー）
function WritingGuide() {
  return (
    <g aria-hidden="true">
      <rect x="5" y="5" width="99" height="99" fill="none" stroke="#c8c8c8" strokeWidth="1" />
      <line x1="5" y1="54.5" x2="104" y2="54.5" stroke="#b8d4e8" strokeWidth="0.8" strokeDasharray="4 3" />
      <line x1="54.5" y1="5" x2="54.5" y2="104" stroke="#b8d4e8" strokeWidth="0.8" strokeDasharray="4 3" />
    </g>
  );
}

export function KanaAnimator({ kanaChar, progress, onStrokeStartRatios }: KanaAnimatorProps) {
  const { strokes, loading } = useSvgStrokes(kanaChar?.unicode ?? null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [pathLengths, setPathLengths] = useState<number[]>([]);

  // パスの長さをSVG DOM経由で計算（paint前に同期実行）
  useLayoutEffect(() => {
    if (strokes.length === 0 || !svgRef.current) {
      setPathLengths([]);
      return;
    }
    const pathEls = svgRef.current.querySelectorAll('[data-stroke-index]');
    const lengths: number[] = [];
    pathEls.forEach(el => {
      lengths.push((el as SVGPathElement).getTotalLength());
    });
    setPathLengths(lengths);
  }, [strokes]);

  // strokeStartRatiosを計算して親に通知
  useEffect(() => {
    if (pathLengths.length === 0 || !onStrokeStartRatios) return;
    const total = pathLengths.reduce((s, l) => s + l, 0);
    if (total === 0) return;
    let cum = 0;
    const ratios = pathLengths.map(len => {
      const r = cum / total;
      cum += len;
      return r;
    });
    onStrokeStartRatios(ratios);
  }, [pathLengths]); // eslint-disable-line react-hooks/exhaustive-deps

  // 文字未選択時のプレースホルダー
  if (!kanaChar) {
    return (
      <div className="relative w-[min(60vw,260px)] h-[min(60vw,260px)] flex items-center justify-center">
        <svg
          viewBox="0 0 109 109"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          aria-label="文字を選んでください"
        >
          <WritingGuide />
          <text
            x="54.5"
            y="64"
            textAnchor="middle"
            fontSize="14"
            fill="#b0aaa8"
            fontFamily="sans-serif"
          >
            もじを えらんで
          </text>
        </svg>
      </div>
    );
  }

  const n = strokes.length;

  // 描画距離ベースの累積長を計算
  const totalLength = pathLengths.reduce((sum, len) => sum + len, 0);
  const cumulative = pathLengths.reduce((acc, len) => {
    acc.push((acc[acc.length - 1] ?? 0) + len);
    return acc;
  }, [] as number[]);

  return (
    <div className="relative w-[min(60vw,260px)] h-[min(60vw,260px)] flex items-center justify-center">
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center text-kana-muted text-sm">
          読み込み中...
        </div>
      )}
      <svg
        ref={svgRef}
        viewBox="0 0 109 109"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible"
        aria-label={`${kanaChar.char}の書き順アニメーション`}
      >
        {/* 書き取り枠（最背面） */}
        <WritingGuide />

        {/* ガイド（薄いグレー） */}
        <g>
          {strokes.map((stroke, i) => (
            <path
              key={`guide-${i}`}
              d={stroke.d}
              fill="none"
              stroke="#d0ccca"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
        </g>

        {/* アニメーション（カラー・描画距離比例） */}
        <g>
          {strokes.map((stroke, i) => {
            const pathLength = pathLengths[i] ?? 1000;

            const startRatio = i > 0 ? (cumulative[i - 1] ?? 0) / totalLength : 0;
            const endRatio = (cumulative[i] ?? 0) / totalLength;
            const strokeProgress = totalLength > 0
              ? clamp((progress - startRatio) / (endRatio - startRatio), 0, 1)
              : clamp(progress * n - i, 0, 1);

            const dashOffset = pathLength * (1 - strokeProgress);

            return (
              <path
                key={`anim-${i}`}
                data-stroke-index={i}
                d={stroke.d}
                fill="none"
                stroke={getStrokeColor(i)}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={pathLength}
                strokeDashoffset={dashOffset}
              />
            );
          })}
        </g>
      </svg>
    </div>
  );
}

// STROKE_COLORSを再エクスポート（後方互換性のため）
export { STROKE_COLORS };
