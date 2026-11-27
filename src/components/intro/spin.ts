'use client';

import type { Gsap } from '@/components/motion/gsap';

/**
 * Movimientos del ícono "D". Todo se anima con transform y opacity (sin layout).
 *
 * Intro: el ícono sale desde detrás del centro de la palabra, sube en arco hacia la
 * izquierda dando una vuelta completa (360°) y encaja en su lugar, a la izquierda de "DEBAL".
 */

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const smoothstep = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export interface SpinFrame {
  x: number;
  y: number;
  rotation: number;
  scale: number;
  opacity: number;
  /** Opacidad de la copia desenfocada (1 = detrás de la palabra, 0 = nítido). */
  blur: number;
}

/**
 * Cuadro de la intro.
 * @param t progreso 0 → 1
 * @param dx distancia horizontal (px) desde el lugar final del ícono hasta el centro de la palabra
 * @param h alto del ícono (px): define la altura del arco
 * @param rest escala al llegar (el encaje la lleva a 1 con un rebote)
 */
export function introFrame(t: number, dx: number, h: number, rest = 1.12): SpinFrame {
  // Recorrido: centro de la palabra (detrás) → arco por arriba → su lugar
  const travel = smoothstep(0.08, 1, t);
  const arc = Math.sin(Math.PI * travel);
  const behind = 1 - smoothstep(0.35, 0.8, t);
  return {
    x: lerp(dx, 0, travel),
    y: -arc * h * 0.42,
    rotation: -360 * (1 - travel),
    scale: lerp(1.45, rest, smoothstep(0.1, 1, t)) * lerp(0.82, 1, 1 - behind * arc),
    opacity: lerp(0, 0.4, smoothstep(0, 0.16, t)) + 0.6 * smoothstep(0.4, 0.82, t),
    blur: behind,
  };
}

/** Vuelta en reposo y al pasar el mouse: el ícono gira sobre su eje vertical (360°). */
export function flip(gsap: Gsap, el: HTMLElement, { duration = 1.1, lift = 1.08 } = {}) {
  const tl = gsap.timeline();
  tl.set(el, { willChange: 'transform', transformPerspective: 600 });
  tl.to(el, { rotationY: 360, duration, ease: 'power3.inOut' }, 0);
  tl.to(el, { scale: lift, duration: duration * 0.45, ease: 'power2.out', yoyo: true, repeat: 1 }, 0);
  tl.set(el, { clearProps: 'transform,willChange' });
  return tl;
}
