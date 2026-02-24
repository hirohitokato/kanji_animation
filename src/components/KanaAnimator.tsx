import { useEffect, useLayoutEffect, useState, useRef } from 'react';
import type { KanaChar } from '../data/kanaData';

interface StrokeInfo {
  d: string;
  id: string;
}

interface KanaAnimatorProps {
  kanaChar: KanaChar;
  progress: number;
}

// 色覚異常対応のパステルカラーパレット (Okabe-Ito ベース)
const STROKE_COLORS = [
  '#5ab4e8', // 水色
  '#4ec49a', // 緑
  '#e8b84b', // 黄
  '#e89050', // 橙
  '#6090c8', // 青
  '#e87060', // 赤橙
  '#d890b8', // ピンク
];

function getStrokeColor(index: number): string {
  return STROKE_COLORS[index % STROKE_COLORS.length];
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function KanaAnimator({ kanaChar, progress }: KanaAnimatorProps) {
  const [strokes, setStrokes] = useState<StrokeInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const svgRef = useRef<SVGSVGElement>(null);
  const [pathLengths, setPathLengths] = useState<number[]>([]);

  // SVGデータをフェッチしてストロークを抽出
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setStrokes([]);
    setPathLengths([]);

    fetch(`/kanjivg/${kanaChar.unicode}.svg`)
      .then(res => res.text())
      .then(text => {
        if (cancelled) return;
        const parser = new DOMParser();
        const doc = parser.parseFromString(text, 'image/svg+xml');

        // StrokePaths グループを探す
        const strokePathsGroup = doc.querySelector(`[id^="kvg:StrokePaths_"]`);
        if (!strokePathsGroup) return;

        // 全pathを順番に抽出 (s1, s2, ... の順)
        const paths = Array.from(strokePathsGroup.querySelectorAll('path'));
        const extracted: StrokeInfo[] = paths.map(p => ({
          d: p.getAttribute('d') ?? '',
          id: p.getAttribute('id') ?? '',
        }));

        setStrokes(extracted);
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
  }, [kanaChar.unicode]);

  // パスの長さをSVG DOM経由で計算（paint前に同期実行）
  useLayoutEffect(() => {
    if (strokes.length === 0 || !svgRef.current) return;
    const pathEls = svgRef.current.querySelectorAll('[data-stroke-index]');
    const lengths: number[] = [];
    pathEls.forEach(el => {
      lengths.push((el as SVGPathElement).getTotalLength());
    });
    setPathLengths(lengths);
  }, [strokes]);

  const n = strokes.length;

  return (
    <div className="animator-container">
      {loading && (
        <div className="animator-loading">読み込み中...</div>
      )}
      <svg
        ref={svgRef}
        viewBox="0 0 109 109"
        xmlns="http://www.w3.org/2000/svg"
        className="animator-svg"
        aria-label={`${kanaChar.char}の書き順アニメーション`}
      >
        {/* ガイド（薄いグレー） */}
        <g className="guide-layer">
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

        {/* アニメーション（カラー） */}
        <g className="animation-layer">
          {strokes.map((stroke, i) => {
            const strokeProgress = clamp(progress * n - i, 0, 1);
            const pathLength = pathLengths[i] ?? 1000;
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
