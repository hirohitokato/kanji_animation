import { useState, useEffect, useCallback } from 'react';
import { KanaAnimator } from './components/KanaAnimator';
import { AnimationControls } from './components/AnimationControls';
import { KanaGrid } from './components/KanaGrid';
import { hiraganaRows, katakanaRows } from './data/kanaData';
import type { KanaChar } from './data/kanaData';
import { useAnimation } from './hooks/useAnimation';

type Tab = 'hiragana' | 'katakana';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('hiragana');
  const [selectedChar, setSelectedChar] = useState<KanaChar | null>(null);
  const { progress, isPlaying, setProgress, togglePlay, play } = useAnimation();

  const rows = activeTab === 'hiragana' ? hiraganaRows : katakanaRows;

  const handleSelectChar = useCallback((kc: KanaChar) => {
    setSelectedChar(kc);
  }, []);

  // タブ切り替え時は選択をクリア
  const handleTabChange = useCallback((tab: Tab) => {
    setActiveTab(tab);
    setSelectedChar(null);
  }, []);

  // 文字が選択されたときのみ自動再生
  useEffect(() => {
    if (selectedChar !== null) {
      play(0);
    }
  }, [selectedChar]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="flex flex-col min-h-screen max-w-[800px] mx-auto pb-6 md:shadow-md md:rounded-2xl md:my-6 bg-kana-surface">
      {/* 上段: アニメーション表示 */}
      <section className="flex flex-col items-center px-4 pt-6 pb-3 bg-kana-surface border-b border-kana-border" aria-label="書き順アニメーション">
        <div className="text-4xl font-medium text-kana-muted leading-none mb-2" aria-live="polite">
          {selectedChar?.char ?? '\u00A0'}
        </div>
        <KanaAnimator kanaChar={selectedChar} progress={progress} />
      </section>

      {/* 中段: コントロール */}
      <section className="px-6 py-3 bg-kana-surface border-b border-kana-border shadow-sm" aria-label="アニメーションコントロール">
        <AnimationControls
          progress={progress}
          isPlaying={isPlaying}
          disabled={selectedChar === null}
          onProgressChange={setProgress}
          onTogglePlay={togglePlay}
        />
      </section>

      {/* 下段: 文字一覧タブ */}
      <section className="flex-1 flex flex-col bg-kana-surface-alt overflow-hidden" aria-label="かな一覧">
        <div className="flex border-b-2 border-kana-border bg-kana-surface px-2" role="tablist">
          <button
            role="tab"
            className={`px-5 py-2.5 text-[0.95rem] font-medium border-b-2 -mb-0.5 transition-colors ${
              activeTab === 'hiragana'
                ? 'text-kana-accent border-kana-accent'
                : 'text-kana-muted border-transparent hover:text-kana-text'
            }`}
            aria-selected={activeTab === 'hiragana'}
            onClick={() => handleTabChange('hiragana')}
          >
            ひらがな
          </button>
          <button
            role="tab"
            className={`px-5 py-2.5 text-[0.95rem] font-medium border-b-2 -mb-0.5 transition-colors ${
              activeTab === 'katakana'
                ? 'text-kana-accent border-kana-accent'
                : 'text-kana-muted border-transparent hover:text-kana-text'
            }`}
            aria-selected={activeTab === 'katakana'}
            onClick={() => handleTabChange('katakana')}
          >
            カタカナ
          </button>
        </div>
        <div role="tabpanel" className="flex-1 flex flex-col overflow-hidden">
          <KanaGrid
            rows={rows}
            selectedChar={selectedChar}
            onSelectChar={handleSelectChar}
          />
        </div>
      </section>

      <footer className="text-center px-4 py-2 text-kana-muted text-xs bg-kana-surface border-t border-kana-border">
        <small>
          書き順データ:{' '}
          <a
            href="https://kanjivg.tagaini.net/"
            target="_blank"
            rel="noopener noreferrer"
          >
            KanjiVG
          </a>{' '}
          © 2009-2025 Ulrich Apel (CC BY-SA 3.0)
        </small>
      </footer>
    </div>
  );
}
