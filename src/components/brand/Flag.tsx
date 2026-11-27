/** Banderas simplificadas en SVG (sin emojis: en Windows no se ven como banderas). */
export type FlagCode = 'VE' | 'BR' | 'US';

/** Estrella de 5 puntas centrada en (cx, cy) con radio exterior r. */
function star(cx: number, cy: number, r: number) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 === 0 ? r : r * 0.42;
    pts.push(`${(cx + Math.cos(a) * rr).toFixed(2)},${(cy + Math.sin(a) * rr).toFixed(2)}`);
  }
  return pts.join(' ');
}

/** Arco de 8 estrellas de la bandera de Venezuela. */
const VE_STARS = Array.from({ length: 8 }, (_, i) => {
  const a = Math.PI + (Math.PI * (i + 0.5)) / 8; // de izquierda a derecha, por arriba
  return star(13.5 + Math.cos(a) * 4.6, 12.4 + Math.sin(a) * 4.6, 0.62);
});

/** Con `label`, la bandera se anuncia como imagen; sin `label`, es decorativa (va junto a un texto). */
export function Flag({ code, label, className = 'h-4 w-6' }: { code: FlagCode; label?: string; className?: string }) {
  const cls = `${className} shrink-0 rounded-[2px]`;
  const a11y = label ? ({ role: 'img', 'aria-label': label } as const) : ({ 'aria-hidden': true } as const);
  if (code === 'VE') {
    return (
      <svg viewBox="0 0 27 18" className={cls} {...a11y}>
        <rect width="27" height="6" fill="#FFCC00" />
        <rect y="6" width="27" height="6" fill="#00247D" />
        <rect y="12" width="27" height="6" fill="#CF142B" />
        {VE_STARS.map((p) => (
          <polygon key={p} points={p} fill="#fff" />
        ))}
      </svg>
    );
  }
  if (code === 'US') {
    return (
      <svg viewBox="0 0 27 18" className={cls} {...a11y}>
        <rect width="27" height="18" fill="#fff" />
        {Array.from({ length: 7 }, (_, i) => (
          <rect key={i} y={(i * 2 * 18) / 13} width="27" height={18 / 13} fill="#B22234" />
        ))}
        <rect width="10.8" height={(7 * 18) / 13} fill="#3C3B6E" />
        {Array.from({ length: 4 }, (_, r) =>
          Array.from({ length: 5 }, (_, c) => (
            <circle key={`${r}-${c}`} cx={1.3 + c * 2.05} cy={1.35 + r * 2.15} r="0.42" fill="#fff" />
          )),
        )}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 27 18" className={cls} {...a11y}>
      <rect width="27" height="18" fill="#009C3B" />
      <path d="M13.5 2 25 9 13.5 16 2 9z" fill="#FFDF00" />
      <circle cx="13.5" cy="9" r="4" fill="#002776" />
      <path d="M9.6 8.2c2.6-.4 5.4.2 7.7 1.6" stroke="#fff" strokeWidth="0.7" fill="none" />
    </svg>
  );
}
