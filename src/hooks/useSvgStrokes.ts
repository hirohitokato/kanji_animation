import { useEffect, useState } from 'react';

export interface StrokeInfo {
  d: string;
  id: string;
}

// モジュールスコープキャッシュ
const cache = new Map<string, StrokeInfo[]>();

export function useSvgStrokes(unicode: string | null): { strokes: StrokeInfo[]; loading: boolean } {
  const [strokes, setStrokes] = useState<StrokeInfo[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!unicode) {
      setStrokes([]);
      setLoading(false);
      return;
    }

    // キャッシュヒット
    const cached = cache.get(unicode);
    if (cached) {
      setStrokes(cached);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setStrokes([]);

    fetch(`/kanjivg/${unicode}.svg`)
      .then(res => res.text())
      .then(text => {
        if (cancelled) return;
        const parser = new DOMParser();
        const doc = parser.parseFromString(text, 'image/svg+xml');

        const strokePathsGroup = doc.querySelector('[id^="kvg:StrokePaths_"]');
        if (!strokePathsGroup) {
          setLoading(false);
          return;
        }

        const paths = Array.from(strokePathsGroup.querySelectorAll('path'));
        const extracted: StrokeInfo[] = paths.map(p => ({
          d: p.getAttribute('d') ?? '',
          id: p.getAttribute('id') ?? '',
        }));

        cache.set(unicode, extracted);
        setStrokes(extracted);
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
  }, [unicode]);

  return { strokes, loading };
}
