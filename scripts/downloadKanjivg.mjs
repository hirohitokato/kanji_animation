/**
 * KanjiVGからひらがな・カタカナのSVGファイルをダウンロードするスクリプト
 * 実行: node scripts/downloadKanjivg.mjs
 */

import { writeFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = join(__dirname, '../public/kanjivg');

// ひらがな・カタカナのUnicodeコードポイント
const HIRAGANA = [
  // あ行
  0x3042, 0x3044, 0x3046, 0x3048, 0x304A,
  // か行
  0x304B, 0x304D, 0x304F, 0x3051, 0x3053,
  // さ行
  0x3055, 0x3057, 0x3059, 0x305B, 0x305D,
  // た行
  0x305F, 0x3061, 0x3064, 0x3066, 0x3068,
  // な行
  0x306A, 0x306B, 0x306C, 0x306D, 0x306E,
  // は行
  0x306F, 0x3072, 0x3075, 0x3078, 0x307B,
  // ま行
  0x307E, 0x307F, 0x3080, 0x3081, 0x3082,
  // や行
  0x3084, 0x3086, 0x3088,
  // ら行
  0x3089, 0x308A, 0x308B, 0x308C, 0x308D,
  // わ行
  0x308F, 0x3092, 0x3093,
];

const KATAKANA = [
  // ア行
  0x30A2, 0x30A4, 0x30A6, 0x30A8, 0x30AA,
  // カ行
  0x30AB, 0x30AD, 0x30AF, 0x30B1, 0x30B3,
  // サ行
  0x30B5, 0x30B7, 0x30B9, 0x30BB, 0x30BD,
  // タ行
  0x30BF, 0x30C1, 0x30C4, 0x30C6, 0x30C8,
  // ナ行
  0x30CA, 0x30CB, 0x30CC, 0x30CD, 0x30CE,
  // ハ行
  0x30CF, 0x30D2, 0x30D5, 0x30D8, 0x30DB,
  // マ行
  0x30DE, 0x30DF, 0x30E0, 0x30E1, 0x30E2,
  // ヤ行
  0x30E4, 0x30E6, 0x30E8,
  // ラ行
  0x30E9, 0x30EA, 0x30EB, 0x30EC, 0x30ED,
  // ワ行
  0x30EF, 0x30F2, 0x30F3,
];

const ALL_CODEPOINTS = [...HIRAGANA, ...KATAKANA];

function toKanjivgFilename(codepoint) {
  return codepoint.toString(16).padStart(5, '0') + '.svg';
}

async function downloadSvg(codepoint) {
  const filename = toKanjivgFilename(codepoint);
  const outputPath = join(OUTPUT_DIR, filename);

  if (existsSync(outputPath)) {
    console.log(`  スキップ (既存): ${filename}`);
    return;
  }

  const url = `https://raw.githubusercontent.com/KanjiVG/kanjivg/master/kanji/${filename}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      console.error(`  エラー: ${filename} (HTTP ${response.status})`);
      return;
    }
    const text = await response.text();
    await writeFile(outputPath, text, 'utf-8');
    console.log(`  ダウンロード完了: ${filename} (U+${codepoint.toString(16).toUpperCase()})`);
  } catch (err) {
    console.error(`  フェッチエラー: ${filename} - ${err.message}`);
  }
}

async function main() {
  console.log('KanjiVG SVGダウンロードスクリプト開始');
  console.log(`出力先: ${OUTPUT_DIR}`);
  console.log(`対象文字数: ${ALL_CODEPOINTS.length}`);
  console.log('');

  // 出力ディレクトリ確認
  if (!existsSync(OUTPUT_DIR)) {
    await mkdir(OUTPUT_DIR, { recursive: true });
  }

  // 並列ダウンロード（5件ずつ）
  const BATCH_SIZE = 5;
  for (let i = 0; i < ALL_CODEPOINTS.length; i += BATCH_SIZE) {
    const batch = ALL_CODEPOINTS.slice(i, i + BATCH_SIZE);
    await Promise.all(batch.map(cp => downloadSvg(cp)));
  }

  console.log('\n完了！');
}

main().catch(err => {
  console.error('スクリプトエラー:', err);
  process.exit(1);
});
