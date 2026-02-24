# 設計書: ひらがな/カタカナ書き順アニメーション

## 1. アーキテクチャ概要

```
kana_animation/
├── public/
│   └── kanjivg/          # KanjiVGのSVGファイル (例: 03042.svg)
├── src/
│   ├── data/
│   │   └── kanaData.ts   # ひらがな・カタカナの定義データ
│   ├── components/
│   │   ├── KanaAnimator.tsx    # SVGアニメーション表示
│   │   ├── AnimationControls.tsx # スライダー・再生ボタン
│   │   └── KanaGrid.tsx        # 文字一覧グリッド
│   ├── hooks/
│   │   └── useAnimation.ts     # アニメーション制御ロジック
│   ├── App.tsx           # メインコンポーネント
│   ├── App.css           # メインスタイル
│   └── main.tsx          # エントリーポイント
├── scripts/
│   └── downloadKanjivg.mjs  # SVGダウンロードスクリプト
└── doc/
    ├── PLAN.md
    ├── REQUIREMENTS.md
    └── DESIGN.md
```

## 2. データ設計

### 2.1 kanaData.ts

```typescript
export interface KanaChar {
  char: string;       // 文字 (例: "あ")
  unicode: string;    // Unicodeコードポイント小文字16進数 (例: "03042")
}

export interface KanaRow {
  rowName: string;    // 行名 (例: "あ行")
  chars: KanaChar[];
}

// ひらがな・カタカナそれぞれの行データ
export const hiraganaRows: KanaRow[];
export const katakanaRows: KanaRow[];
```

### 2.2 Unicodeコードポイント対応表

**ひらがな:**
| 文字 | コードポイント | ファイル名 |
|------|--------------|---------|
| あ | U+3042 | 03042.svg |
| い | U+3044 | 03044.svg |
| う | U+3046 | 03046.svg |
| え | U+3048 | 03048.svg |
| お | U+304A | 0304a.svg |
| か | U+304B | 0304b.svg |
| き | U+304D | 0304d.svg |
| く | U+304F | 0304f.svg |
| け | U+3051 | 03051.svg |
| こ | U+3053 | 03053.svg |
| （以下同様）|

**カタカナ:**
| 文字 | コードポイント | ファイル名 |
|------|--------------|---------|
| ア | U+30A2 | 030a2.svg |
| イ | U+30A4 | 030a4.svg |
| （以下同様）|

## 3. コンポーネント設計

### 3.1 App.tsx（メインコンポーネント）

**状態:**
- `selectedChar: KanaChar` - 現在選択されている文字
- `activeTab: 'hiragana' | 'katakana'` - アクティブなタブ
- `progress: number` - アニメーション位置 (0.0-1.0)
- `isPlaying: boolean` - 再生状態

**レイアウト:**
```
+----------------------------------+
|      KanaAnimator                |
|   (文字アニメーション表示)         |
+----------------------------------+
|      AnimationControls           |
|   [←─────────────→] [▶/⏸]       |
+----------------------------------+
|  [ひらがな] [カタカナ]            |
|      KanaGrid                    |
|  (文字一覧グリッド)               |
+----------------------------------+
```

### 3.2 KanaAnimator.tsx

**Props:**
```typescript
interface KanaAnimatorProps {
  kanaChar: KanaChar;
  progress: number;  // 0.0-1.0
}
```

**処理フロー:**
1. `kanaChar.unicode` からSVGファイルを `/kanjivg/${unicode}.svg` でフェッチ
2. SVGテキストをパース (DOMParser)
3. `<g id="kvg:StrokeOrder_XXXXX">` 内の `<path>` 要素を順番に抽出
4. ガイドSVG（グレー、全パスを透過表示）をレンダリング
5. `progress` に基づいて各パスの `stroke-dashoffset` を計算してレンダリング

**アニメーション計算:**
```
各ストローク i (0-indexed, 全画数N) について:
  strokeProgress = clamp(progress * N - i, 0.0, 1.0)
  dashOffset = pathLength * (1.0 - strokeProgress)
```

**SVG構造の読み方:**
KanjiVGのSVGは以下のような構造:
```xml
<svg>
  <g id="kvg:StrokeOrder_03042">
    <path id="kvg:03042-s1" d="M..." />
    <path id="kvg:03042-s2" d="M..." />
    ...
  </g>
</svg>
```

ストロークIDのパターン: `kvg:XXXXX-s\d+`

### 3.3 AnimationControls.tsx

**Props:**
```typescript
interface AnimationControlsProps {
  progress: number;
  isPlaying: boolean;
  onProgressChange: (value: number) => void;
  onTogglePlay: () => void;
}
```

### 3.4 KanaGrid.tsx

**Props:**
```typescript
interface KanaGridProps {
  rows: KanaRow[];
  selectedChar: KanaChar;
  onSelectChar: (char: KanaChar) => void;
}
```

## 4. useAnimation フック

```typescript
function useAnimation(totalDuration: number = 3000) {
  // progress: 0.0-1.0 のアニメーション位置
  // isPlaying: 再生状態
  // play/pause/reset/setProgress の操作関数
  // requestAnimationFrame を使ったアニメーションループ
}
```

## 5. 色彩設計

### ストロークカラーパレット（色覚異常対応）

Okabe-Itoパレットをパステル化:
```
STROKE_COLORS = [
  '#70c8f7',  // 水色 (青)
  '#73d4a8',  // 緑
  '#f5c86e',  // 黄
  '#f5a06e',  // 橙
  '#7aacdc',  // 青
  '#f5876e',  // 赤橙
  '#e8a0c6',  // ピンク
]
```

### UIカラー

```css
--color-bg: #f8f6f2         /* クリーム白 */
--color-surface: #ffffff    /* 白 */
--color-border: #e8e4de     /* 薄いベージュ */
--color-text: #4a4540       /* 温かみのある濃いグレー */
--color-text-muted: #9a9590 /* 薄いグレー */
--color-accent: #7aacdc     /* アクセントブルー */
--color-selected: #e8f2fb   /* 選択中の薄い青 */
--color-guide: #d0ccca      /* ガイド文字グレー */
```

## 6. SVGレンダリング詳細

KanjiVGのSVGは109x109のビューポートを持つ。
アプリではこれを適宜スケールして表示する。

### ガイド表示
- 全パスを `stroke="#d0ccca"` `stroke-width="3"` `fill="none"` でレンダリング

### アニメーション表示（カラー）
- 各パスを対応する色でレンダリング
- `stroke-dasharray="pathLength"` `stroke-dashoffset="pathLength * (1 - strokeProgress)"` を設定
- `stroke-linecap="round"` `stroke-linejoin="round"` で滑らかに

## 7. パフォーマンス考慮

- SVGデータはuseEffectでフェッチし、useStateにキャッシュ（文字変更時のみ再フェッチ）
- アニメーションはrequestAnimationFrameを使用
- SVGのpathLengthはSVGDOMのgetTotalLength()で取得（ブラウザに計算を委譲）

## 8. レスポンシブ対応

```css
/* アニメーション表示エリア */
.animator-area {
  width: min(80vw, 300px);
  height: min(80vw, 300px);
}

/* 文字グリッドのボタンサイズ */
@media (max-width: 600px) {
  .kana-btn { font-size: 1.2rem; padding: 6px; }
}
@media (min-width: 601px) {
  .kana-btn { font-size: 1.5rem; padding: 8px; }
}
```
