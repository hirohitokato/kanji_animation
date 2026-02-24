import { useEffect, useLayoutEffect, useState, useRef } from 'react';
import type { KanaChar } from '../data/kanaData';

interface StrokeInfo {
  d: string;
  id: string;
}

interface KanaAnimatorProps {
  kanaChar: KanaChar | null;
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
  const [loading, setLoading] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const [pathLengths, setPathLengths] = useState<number[]>([]);

  // SVGデータをフェッチしてストロークを抽出
  useEffect(() => {
    if (!kanaChar) {
      setStrokes([]);
      setPathLengths([]);
      setLoading(false);
      return;
    }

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
  }, [kanaChar?.unicode]);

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

  // 文字未選択時のプレースホルダー表示
  if (!kanaChar) {
    return (
      <div className="relative w-[min(60vw,260px)] h-[min(60vw,260px)] flex items-center justify-center">
        <div className="w-32 h-32 border-2 border-dashed border-kana-border rounded-lg flex items-center justify-center">
          <span className="text-kana-muted text-sm text-center leading-relaxed px-2">
            もじ を えらんで<br />ください
          </span>
        </div>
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

            // 描画距離ベースの進捗計算
            const startRatio = i > 0 ? (cumulative[i - 1] ?? 0) / totalLength : 0;
            const endRatio = (cumulative[i] ?? 0) / totalLength;
            const strokeProgress = totalLength > 0
              ? clamp((progress - startRatio) / (endRatio - startRatio), 0, 1)
              : clamp(progress * n - i, 0, 1); // フォールバック（等時間）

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
