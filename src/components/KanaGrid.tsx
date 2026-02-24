import type { KanaChar, KanaRow } from '../data/kanaData';

interface KanaGridProps {
  rows: KanaRow[];
  selectedChar: KanaChar;
  onSelectChar: (char: KanaChar) => void;
}

export function KanaGrid({ rows, selectedChar, onSelectChar }: KanaGridProps) {
  return (
    <div className="kana-grid">
      {rows.map(row => (
        <div key={row.rowName} className="kana-row">
          <span className="row-label">{row.rowName}</span>
          <div className="kana-chars">
            {row.chars.map(kc => (
              <button
                key={kc.unicode}
                className={`kana-btn${selectedChar.unicode === kc.unicode ? ' selected' : ''}`}
                onClick={() => onSelectChar(kc)}
                aria-pressed={selectedChar.unicode === kc.unicode}
                aria-label={kc.char}
              >
                {kc.char}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
