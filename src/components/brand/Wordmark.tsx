import type { CSSProperties, Ref } from 'react';
import { WORDMARK_INLINE, WORDMARK_STACKED } from './logo-data';

export type WordmarkLayout = 'stacked' | 'inline';

const LAYOUTS = { stacked: WORDMARK_STACKED, inline: WORDMARK_INLINE } as const;
/** Margen alrededor de cada letra (unidades del logo) para que el desenfoque no se corte. */
const PAD = 8;

/**
 * Logotipo "DEBAL STUDIO" con trazos exactos (Montserrat Bold + Medium).
 * - `stacked`: DEBAL grande y STUDIO chico y espaciado debajo (hero), como el logo original.
 * - `inline`: todo en una línea (navbar, footer).
 * Con `split`, cada letra vive en su propia capa (para la intro: unas caen, otras aparecen).
 * El tamaño se controla con la clase (alto o ancho); la otra medida sale de la proporción.
 */
export function Wordmark({
  layout = 'inline',
  className = 'h-5',
  split = false,
  rootRef,
  style,
}: {
  layout?: WordmarkLayout;
  className?: string;
  split?: boolean;
  rootRef?: Ref<HTMLSpanElement>;
  style?: CSSProperties;
}) {
  const { width: W, height: H, letters } = LAYOUTS[layout];

  if (!split) {
    return (
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className={`wordmark inline-block align-middle ${className}`}
        style={{ aspectRatio: `${W} / ${H}`, ...style }}
        aria-hidden="true"
        focusable="false"
      >
        {letters.map((l, i) => (
          <path key={i} d={l.d} fill="#F5F5F7" />
        ))}
      </svg>
    );
  }

  return (
    <span
      ref={rootRef}
      className={`wordmark relative inline-block align-middle ${className}`}
      style={{ aspectRatio: `${W} / ${H}`, ...style }}
      aria-hidden="true"
    >
      {letters.map((l, i) => {
        const b = l.box;
        const pos = {
          left: `${((b.x - PAD) / W) * 100}%`,
          top: `${((b.y - PAD) / H) * 100}%`,
          width: `${((b.w + PAD * 2) / W) * 100}%`,
          height: `${((b.h + PAD * 2) / H) * 100}%`,
          '--i': i,
        } as CSSProperties;
        return (
          <span
            key={i}
            className="wm-letter absolute block"
            data-drop={l.drop ? '' : undefined}
            data-group={l.group}
            style={pos}
          >
            <svg viewBox={`${b.x - PAD} ${b.y - PAD} ${b.w + PAD * 2} ${b.h + PAD * 2}`} className="absolute inset-0 h-full w-full" focusable="false">
              <path d={l.d} fill="#F5F5F7" />
            </svg>
          </span>
        );
      })}
    </span>
  );
}

export const WORDMARK_RATIO = { stacked: WORDMARK_STACKED.width / WORDMARK_STACKED.height, inline: WORDMARK_INLINE.width / WORDMARK_INLINE.height };
export const WORDMARK_SIZE = { stacked: { w: WORDMARK_STACKED.width, h: WORDMARK_STACKED.height }, inline: { w: WORDMARK_INLINE.width, h: WORDMARK_INLINE.height } };
