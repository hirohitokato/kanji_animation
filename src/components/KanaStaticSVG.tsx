import { useSvgStrokes } from '../hooks/useSvgStrokes';
import { STROKE_COLORS } from '../constants/strokeColors';

interface KanaStaticSVGProps {
  unicode: string;
  char?: string;
}

export function KanaStaticSVG({ unicode, char }: KanaStaticSVGProps) {
  const { strokes, loading } = useSvgStrokes(unicode);

  if (loading) {
    return <span className="text-current opacity-50 text-2xl">{char ?? '…'}</span>;
  }

  if (strokes.length === 0) {
    return <span className="text-current text-2xl">{char ?? ''}</span>;
  }

  return (
    <svg
      viewBox="0 0 109 109"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      {strokes.map((stroke, i) => (
        <path
          key={stroke.id || i}
          d={stroke.d}
          fill="none"
          stroke={STROKE_COLORS[i % STROKE_COLORS.length]}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}
