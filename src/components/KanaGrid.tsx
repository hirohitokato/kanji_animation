import { useEffect, useRef, useState } from 'react';
import type { KanaChar, KanaRow } from '../data/kanaData';
import { KanaStaticSVG } from './KanaStaticSVG';

interface KanaGridProps {
  rows: KanaRow[];
  selectedChar: KanaChar | null;
  onSelectChar: (char: KanaChar) => void;
}

interface KanaGridRowProps {
  row: KanaRow;
  selectedChar: KanaChar | null;
  onSelectChar: (char: KanaChar) => void;
}

function KanaGridRow({ row, selectedChar, onSelectChar }: KanaGridRowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="flex items-center gap-1.5 px-8 py-4 rounded hover:bg-kana-accent/5">
      <span className="text-xl text-kana-muted w-9 shrink-0 text-right pr-1">
        {row.rowName}
      </span>
      <div className="flex flex-1 gap-4">
        {row.chars.map((kc, idx) => {
          if (kc === null) {
            return (
              <div
                key={`spacer-${idx}`}
                className="flex-1 aspect-square"
                aria-hidden="true"
              />
            );
          }

          const isSelected = selectedChar !== null && selectedChar.unicode === kc.unicode;
          return (
            <button
              key={kc.unicode}
              className={`flex-1 aspect-square rounded flex items-center justify-center leading-none border-[1.5px] transition-all duration-100 p-1 ${
                isSelected
                  ? 'bg-kana-selected border-kana-accent text-kana-accent font-medium shadow-sm'
                  : 'bg-kana-surface border-kana-border text-kana-text hover:bg-kana-accent-light hover:border-kana-accent hover:-translate-y-px hover:shadow-md'
              }`}
              onClick={() => onSelectChar(kc)}
              aria-pressed={isSelected}
              aria-label={kc.char}
            >
              {isVisible ? (
                <KanaStaticSVG unicode={kc.unicode} char={kc.char} />
              ) : (
                <span className="text-2xl">{kc.char}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function KanaGrid({ rows, selectedChar, onSelectChar }: KanaGridProps) {
  return (
    <div className="px-2 pb-4 pt-2 overflow-y-auto flex-1">
      {rows.map(row => (
        <KanaGridRow
          key={row.rowName}
          row={row}
          selectedChar={selectedChar}
          onSelectChar={onSelectChar}
        />
      ))}
    </div>
  );
}
