// 色覚異常対応のパステルカラーパレット (Okabe-Ito ベース)
export const STROKE_COLORS = [
  '#5ab4e8', // 水色
  '#4ec49a', // 緑
  '#e8b84b', // 黄
  '#e89050', // 橙
  '#6090c8', // 青
  '#e87060', // 赤橙
  '#d890b8', // ピンク
];

export function getStrokeColor(index: number): string {
  return STROKE_COLORS[index % STROKE_COLORS.length];
}
