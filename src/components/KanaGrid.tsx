import type { KanaChar, KanaRow } from '../data/kanaData';

interface KanaGridProps {
  rows: KanaRow[];
  selectedChar: KanaChar | null;
  onSelectChar: (char: KanaChar) => void;
}

export function KanaGrid({ rows, selectedChar, onSelectChar }: KanaGridProps) {
  return (
    <div className="px-2 pb-4 pt-2 overflow-y-auto flex-1">
      {rows.map(row => (
        <div key={row.rowName} className="flex items-center gap-1.5 px-8 py-4 rounded hover:bg-kana-accent/5">
          <span className="text-xl text-kana-muted w-9 shrink-0 text-right pr-1">
            {row.rowName}
          </span>
          <div className="flex flex-1 gap-4">
            {row.chars.map(kc => {
              const isSelected = selectedChar !== null && selectedChar.unicode === kc.unicode;
              return (
                <button
                  key={kc.unicode}
                  className={`flex-1 aspect-square rounded flex items-center justify-center text-4xl leading-none border-[1.5px] transition-all duration-100 ${
                    isSelected
                      ? 'bg-kana-selected border-kana-accent text-kana-accent font-medium shadow-sm'
                      : 'bg-kana-surface border-kana-border text-kana-text hover:bg-kana-accent-light hover:border-kana-accent hover:-translate-y-px hover:shadow-md'
                  }`}
                  onClick={() => onSelectChar(kc)}
                  aria-pressed={isSelected}
                  aria-label={kc.char}
                >
                  {kc.char}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
