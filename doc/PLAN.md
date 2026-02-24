# 実装計画: ひらがな/カタカナ書き順アニメーション

## フェーズ1: 準備・ドキュメント

- [x] REQUIREMENTS.md 作成
- [x] DESIGN.md 作成
- [x] PLAN.md 作成

## フェーズ2: データ準備

- [ ] `scripts/downloadKanjivg.mjs` 作成
  - ひらがな・カタカナ92文字のSVGをKanjiVGからダウンロード
  - `public/kanjivg/` に配置
- [ ] スクリプト実行・SVGファイル確認

## フェーズ3: データ定義

- [ ] `src/data/kanaData.ts` 作成
  - ひらがな・カタカナのUnicode対応表
  - あいうえお順の行データ

## フェーズ4: コアロジック

- [ ] `src/hooks/useAnimation.ts` 作成
  - requestAnimationFrameを使ったアニメーションループ
  - play/pause/reset/setProgress

## フェーズ5: コンポーネント実装

- [ ] `src/components/KanaAnimator.tsx`
  - SVGフェッチ・パース
  - ガイド表示 + カラーアニメーション表示
- [ ] `src/components/AnimationControls.tsx`
  - スライダー + 再生/一時停止ボタン
- [ ] `src/components/KanaGrid.tsx`
  - タブ切り替え + 文字グリッド

## フェーズ6: App統合・スタイリング

- [ ] `src/App.tsx` 書き換え
- [ ] `src/App.css` 書き換え（柔らかいカラーテーマ）
- [ ] `src/index.css` 書き換え（ベーススタイル）
- [ ] `index.html` 更新（タイトル等）

## フェーズ7: 動作確認

- [ ] `npm run dev` で動作確認
- [ ] レスポンシブ確認
- [ ] 主要文字のアニメーション確認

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
