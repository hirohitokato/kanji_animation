import { useState, useEffect, useCallback } from 'react';
import { KanaAnimator } from './components/KanaAnimator';
import { AnimationControls } from './components/AnimationControls';
import { KanaGrid } from './components/KanaGrid';
import { hiraganaRows, katakanaRows } from './data/kanaData';
import type { KanaChar } from './data/kanaData';
import { useAnimation } from './hooks/useAnimation';
import './App.css';

type Tab = 'hiragana' | 'katakana';

const INITIAL_CHAR: KanaChar = hiraganaRows[0].chars[0]; // 「あ」

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('hiragana');
  const [selectedChar, setSelectedChar] = useState<KanaChar>(INITIAL_CHAR);
  const { progress, isPlaying, setProgress, togglePlay, play } = useAnimation();

  const rows = activeTab === 'hiragana' ? hiraganaRows : katakanaRows;

  const handleSelectChar = useCallback((kc: KanaChar) => {
    setSelectedChar(kc);
  }, []);

  const handleTabChange = useCallback((tab: Tab) => {
    setActiveTab(tab);
    const firstRows = tab === 'hiragana' ? hiraganaRows : katakanaRows;
    setSelectedChar(firstRows[0].chars[0]);
  }, []);

  // 文字変更時に自動再生
  useEffect(() => {
    play(0);
  }, [selectedChar.unicode]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="app">
      {/* 上段: アニメーション表示 */}
      <section className="animator-section" aria-label="書き順アニメーション">
        <div className="char-label" aria-live="polite">
          {selectedChar.char}
        </div>
        <KanaAnimator kanaChar={selectedChar} progress={progress} />
      </section>

      {/* 中段: コントロール */}
      <section className="controls-section" aria-label="アニメーションコントロール">
        <AnimationControls
          progress={progress}
          isPlaying={isPlaying}
          onProgressChange={setProgress}
          onTogglePlay={togglePlay}
        />
      </section>

      {/* 下段: 文字一覧タブ */}
      <section className="kana-section" aria-label="かな一覧">
        <div className="tab-bar" role="tablist">
          <button
            role="tab"
            className={`tab-btn${activeTab === 'hiragana' ? ' active' : ''}`}
            aria-selected={activeTab === 'hiragana'}
            onClick={() => handleTabChange('hiragana')}
          >
            ひらがな
          </button>
          <button
            role="tab"
            className={`tab-btn${activeTab === 'katakana' ? ' active' : ''}`}
            aria-selected={activeTab === 'katakana'}
            onClick={() => handleTabChange('katakana')}
          >
            カタカナ
          </button>
        </div>
        <div role="tabpanel">
          <KanaGrid
            rows={rows}
            selectedChar={selectedChar}
            onSelectChar={handleSelectChar}
          />
        </div>
      </section>

      <footer className="app-footer">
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
