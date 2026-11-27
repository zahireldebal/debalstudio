import { MARK } from './logo-data';

/**
 * Ícono "D" de Debal Studio (dos formas y un triángulo "play") con el degradado azul → violeta.
 * `idPrefix` debe ser único por instancia en la página (el degradado se referencia por id).
 * `blur` agrega un desenfoque gaussiano (copia que usa la intro mientras el ícono gira).
 */
export function Isotype({
  className = 'size-9',
  idPrefix = 'mark',
  blur = 0,
}: {
  className?: string;
  idPrefix?: string;
  blur?: number;
}) {
  const g = MARK.gradient;
  const gid = `${idPrefix}-dg`;
  const fid = `${idPrefix}-blur`;
  const fill = `url(#${gid})`;
  return (
    <svg
      viewBox={`0 0 ${MARK.width} ${MARK.height}`}
      className={blur > 0 ? `overflow-visible ${className}` : className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gid} gradientUnits="userSpaceOnUse" x1={g.x1} y1={g.y1} x2={g.x2} y2={g.y2}>
          {MARK.stops.map((s) => (
            <stop key={s.offset} offset={s.offset} stopColor={s.color} />
          ))}
        </linearGradient>
        {blur > 0 && (
          <filter id={fid} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation={blur} />
          </filter>
        )}
      </defs>
      <g filter={blur > 0 ? `url(#${fid})` : undefined}>
        <path fill={fill} fillRule="evenodd" d={MARK.left} />
        <path fill={fill} d={MARK.right} />
        <path fill={fill} d={MARK.play} />
      </g>
    </svg>
  );
}

/** Proporción ancho/alto del ícono. */
export const MARK_RATIO = MARK.width / MARK.height;
