export interface KanaChar {
  char: string;
  unicode: string; // 小文字16進数5桁 (例: "03042")
}

export interface KanaRow {
  rowName: string;
  chars: KanaChar[];
}

function toUnicode(codepoint: number): string {
  return codepoint.toString(16).padStart(5, '0');
}

export const hiraganaRows: KanaRow[] = [
  {
    rowName: 'あ行',
    chars: [
      { char: 'あ', unicode: toUnicode(0x3042) },
      { char: 'い', unicode: toUnicode(0x3044) },
      { char: 'う', unicode: toUnicode(0x3046) },
      { char: 'え', unicode: toUnicode(0x3048) },
      { char: 'お', unicode: toUnicode(0x304a) },
    ],
  },
  {
    rowName: 'か行',
    chars: [
      { char: 'か', unicode: toUnicode(0x304b) },
      { char: 'き', unicode: toUnicode(0x304d) },
      { char: 'く', unicode: toUnicode(0x304f) },
      { char: 'け', unicode: toUnicode(0x3051) },
      { char: 'こ', unicode: toUnicode(0x3053) },
    ],
  },
  {
    rowName: 'さ行',
    chars: [
      { char: 'さ', unicode: toUnicode(0x3055) },
      { char: 'し', unicode: toUnicode(0x3057) },
      { char: 'す', unicode: toUnicode(0x3059) },
      { char: 'せ', unicode: toUnicode(0x305b) },
      { char: 'そ', unicode: toUnicode(0x305d) },
    ],
  },
  {
    rowName: 'た行',
    chars: [
      { char: 'た', unicode: toUnicode(0x305f) },
      { char: 'ち', unicode: toUnicode(0x3061) },
      { char: 'つ', unicode: toUnicode(0x3064) },
      { char: 'て', unicode: toUnicode(0x3066) },
      { char: 'と', unicode: toUnicode(0x3068) },
    ],
  },
  {
    rowName: 'な行',
    chars: [
      { char: 'な', unicode: toUnicode(0x306a) },
      { char: 'に', unicode: toUnicode(0x306b) },
      { char: 'ぬ', unicode: toUnicode(0x306c) },
      { char: 'ね', unicode: toUnicode(0x306d) },
      { char: 'の', unicode: toUnicode(0x306e) },
    ],
  },
  {
    rowName: 'は行',
    chars: [
      { char: 'は', unicode: toUnicode(0x306f) },
      { char: 'ひ', unicode: toUnicode(0x3072) },
      { char: 'ふ', unicode: toUnicode(0x3075) },
      { char: 'へ', unicode: toUnicode(0x3078) },
      { char: 'ほ', unicode: toUnicode(0x307b) },
    ],
  },
  {
    rowName: 'ま行',
    chars: [
      { char: 'ま', unicode: toUnicode(0x307e) },
      { char: 'み', unicode: toUnicode(0x307f) },
      { char: 'む', unicode: toUnicode(0x3080) },
      { char: 'め', unicode: toUnicode(0x3081) },
      { char: 'も', unicode: toUnicode(0x3082) },
    ],
  },
  {
    rowName: 'や行',
    chars: [
      { char: 'や', unicode: toUnicode(0x3084) },
      { char: 'ゆ', unicode: toUnicode(0x3086) },
      { char: 'よ', unicode: toUnicode(0x3088) },
    ],
  },
  {
    rowName: 'ら行',
    chars: [
      { char: 'ら', unicode: toUnicode(0x3089) },
      { char: 'り', unicode: toUnicode(0x308a) },
      { char: 'る', unicode: toUnicode(0x308b) },
      { char: 'れ', unicode: toUnicode(0x308c) },
      { char: 'ろ', unicode: toUnicode(0x308d) },
    ],
  },
  {
    rowName: 'わ行',
    chars: [
      { char: 'わ', unicode: toUnicode(0x308f) },
      { char: 'を', unicode: toUnicode(0x3092) },
      { char: 'ん', unicode: toUnicode(0x3093) },
    ],
  },
];

export const katakanaRows: KanaRow[] = [
  {
    rowName: 'ア行',
    chars: [
      { char: 'ア', unicode: toUnicode(0x30a2) },
      { char: 'イ', unicode: toUnicode(0x30a4) },
      { char: 'ウ', unicode: toUnicode(0x30a6) },
      { char: 'エ', unicode: toUnicode(0x30a8) },
      { char: 'オ', unicode: toUnicode(0x30aa) },
    ],
  },
  {
    rowName: 'カ行',
    chars: [
      { char: 'カ', unicode: toUnicode(0x30ab) },
      { char: 'キ', unicode: toUnicode(0x30ad) },
      { char: 'ク', unicode: toUnicode(0x30af) },
      { char: 'ケ', unicode: toUnicode(0x30b1) },
      { char: 'コ', unicode: toUnicode(0x30b3) },
    ],
  },
  {
    rowName: 'サ行',
    chars: [
      { char: 'サ', unicode: toUnicode(0x30b5) },
      { char: 'シ', unicode: toUnicode(0x30b7) },
      { char: 'ス', unicode: toUnicode(0x30b9) },
      { char: 'セ', unicode: toUnicode(0x30bb) },
      { char: 'ソ', unicode: toUnicode(0x30bd) },
    ],
  },
  {
    rowName: 'タ行',
    chars: [
      { char: 'タ', unicode: toUnicode(0x30bf) },
      { char: 'チ', unicode: toUnicode(0x30c1) },
      { char: 'ツ', unicode: toUnicode(0x30c4) },
      { char: 'テ', unicode: toUnicode(0x30c6) },
      { char: 'ト', unicode: toUnicode(0x30c8) },
    ],
  },
  {
    rowName: 'ナ行',
    chars: [
      { char: 'ナ', unicode: toUnicode(0x30ca) },
      { char: 'ニ', unicode: toUnicode(0x30cb) },
      { char: 'ヌ', unicode: toUnicode(0x30cc) },
      { char: 'ネ', unicode: toUnicode(0x30cd) },
      { char: 'ノ', unicode: toUnicode(0x30ce) },
    ],
  },
  {
    rowName: 'ハ行',
    chars: [
      { char: 'ハ', unicode: toUnicode(0x30cf) },
      { char: 'ヒ', unicode: toUnicode(0x30d2) },
      { char: 'フ', unicode: toUnicode(0x30d5) },
      { char: 'ヘ', unicode: toUnicode(0x30d8) },
      { char: 'ホ', unicode: toUnicode(0x30db) },
    ],
  },
  {
    rowName: 'マ行',
    chars: [
      { char: 'マ', unicode: toUnicode(0x30de) },
      { char: 'ミ', unicode: toUnicode(0x30df) },
      { char: 'ム', unicode: toUnicode(0x30e0) },
      { char: 'メ', unicode: toUnicode(0x30e1) },
      { char: 'モ', unicode: toUnicode(0x30e2) },
    ],
  },
  {
    rowName: 'ヤ行',
    chars: [
      { char: 'ヤ', unicode: toUnicode(0x30e4) },
      { char: 'ユ', unicode: toUnicode(0x30e6) },
      { char: 'ヨ', unicode: toUnicode(0x30e8) },
    ],
  },
  {
    rowName: 'ラ行',
    chars: [
      { char: 'ラ', unicode: toUnicode(0x30e9) },
      { char: 'リ', unicode: toUnicode(0x30ea) },
      { char: 'ル', unicode: toUnicode(0x30eb) },
      { char: 'レ', unicode: toUnicode(0x30ec) },
      { char: 'ロ', unicode: toUnicode(0x30ed) },
    ],
  },
  {
    rowName: 'ワ行',
    chars: [
      { char: 'ワ', unicode: toUnicode(0x30ef) },
      { char: 'ヲ', unicode: toUnicode(0x30f2) },
      { char: 'ン', unicode: toUnicode(0x30f3) },
    ],
  },
];
