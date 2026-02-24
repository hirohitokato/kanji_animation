# 実装計画: ひらがな/カタカナ書き順アニメーション

## フェーズ1: 準備・ドキュメント

- [x] REQUIREMENTS.md 作成
- [x] DESIGN.md 作成
- [x] PLAN.md 作成

## フェーズ2: データ準備

- [x] `scripts/downloadKanjivg.mjs` 作成
  - ひらがな・カタカナ92文字のSVGをKanjiVGからダウンロード
  - `public/kanjivg/` に配置
- [x] スクリプト実行・SVGファイル確認

## フェーズ3: データ定義

- [x] `src/data/kanaData.ts` 作成
  - ひらがな・カタカナのUnicode対応表
  - あいうえお順の行データ

## フェーズ4: コアロジック

- [x] `src/hooks/useAnimation.ts` 作成
  - requestAnimationFrameを使ったアニメーションループ
  - play/pause/reset/setProgress

## フェーズ5: コンポーネント実装

- [x] `src/components/KanaAnimator.tsx`
  - SVGフェッチ・パース
  - ガイド表示 + カラーアニメーション表示
- [x] `src/components/AnimationControls.tsx`
  - スライダー + 再生/一時停止ボタン
- [x] `src/components/KanaGrid.tsx`
  - タブ切り替え + 文字グリッド

## フェーズ6: App統合・スタイリング

- [x] `src/App.tsx` 書き換え
- [x] `src/App.css` 書き換え（柔らかいカラーテーマ）
- [x] `src/index.css` 書き換え（ベーススタイル）
- [x] `index.html` 更新（タイトル等）

## フェーズ7: UI改善・Tailwind移行

- [x] 初期状態を無選択に変更（`selectedChar: KanaChar | null`）
  - タブ切り替え時も選択をクリア
  - 文字未選択時はプレースホルダー表示
  - コントロールを disabled 化
- [x] 全幅正方形ボタン（`flex-1 aspect-square`）に変更
- [x] Tailwind CSS v4 全面導入（`@tailwindcss/vite`）
  - `@theme` でカスタムカラー定義
  - `App.css` を削除し Tailwind クラスに移行
- [x] 描画距離比例アニメーション実装
  - 各ストロークのパス長に比例した時間を割り当て
  - 長短混在でも一定速度で描画

## フェーズ8: 動作確認

- [ ] `npm run dev` で動作確認
- [ ] レスポンシブ確認
- [ ] 主要文字のアニメーション確認
- [ ] 初期状態・タブ切り替え・文字選択フローの確認

## 技術的決定事項

### SVGデータの取得方法
**選択: ビルド時にローカルダウンロード**
- スクリプトでひらがな・カタカナの92文字分をKanjiVGからダウンロード
- `public/kanjivg/` に静的ファイルとして配置
- 理由: フロントエンドのみで完結、ランタイムのネットワーク依存なし

### アニメーション方式
**選択: SVG stroke-dashoffset アニメーション**
- `getTotalLength()` でパス長を取得
- `stroke-dasharray = pathLength`
- `stroke-dashoffset = pathLength * (1 - progress)` で描画量を制御
- `requestAnimationFrame` で60fpsのスムーズなアニメーション

### 色彩
**選択: Okabe-Itoパレットのパステル版**
- 色覚異常（P型/D型/T型）対応
- 柔らかい色調でUIと調和

### 再生時間
- 全体3000ms（3秒）で1文字を再生
- 文字切り替え時に自動的に最初から再生
