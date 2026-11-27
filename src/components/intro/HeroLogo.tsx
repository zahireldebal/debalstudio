"use client";

import { useEffect, useRef } from "react";
import { Isotype } from "@/components/brand/Isotype";
import { Wordmark, WORDMARK_SIZE } from "@/components/brand/Wordmark";
import { MARK } from "@/components/brand/logo-data";
import { loadGsap, type Gsap } from "@/components/motion/gsap";
import { writeStorage } from "@/lib/storage";
import { flip, introFrame } from "./spin";

export const INTRO_KEY = "debal:intro";

/**
 * Opción de la intro: el ícono "D" gira 360° por detrás de la palabra y queda a la
 * izquierda de "DEBAL", formando el logo completo. En false, el hero muestra solo la palabra.
 */
export const ICON_INTRO = true;

/** Tiempo máximo total de la intro desde la primera pintura (s). */
const BUDGET = 2.35;
/** Duración del encaje (rebote + destello + onda). */
const SNAP = 0.72;
/** El ícono arranca apenas después de que empiezan a caer las letras. */
const SPIN_DELAY = 0.12;
const SPIN_MAX = 1.35;
/** Con menos tiempo que esto, el ícono entra directo, sin la vuelta. */
const SPIN_MIN = 0.5;
/** Vueltas en reposo: cada cuánto se repite el gesto (s). */
const LOOP_EVERY = 5.5;
const LOOP_FIRST = 3.2;
/** Fin de la caída de las letras (CSS): 10 × 70 ms de escalonado + 0,95 s + margen. */
const LETTERS_END = 1.8;

/* Proporciones del logo completo: ícono (alto = alto de la palabra) + separación + palabra */
const WORD = WORDMARK_SIZE.stacked;
const ICON_W = (WORD.h * MARK.width) / MARK.height;
const GAP = WORD.h * 0.2;
const TOTAL_W = ICON_INTRO ? ICON_W + GAP + WORD.w : WORD.w;
const pct = (v: number) => `${((v / TOTAL_W) * 100).toFixed(3)}%`;

/**
 * Logo grande del hero:
 * 1) Letras (CSS, desde la primera pintura, sin esperar al JavaScript): D, B, L y T, D, O
 *    caen escalonadas con un rebote sutil; E, A y S, U, I aparecen con fade y desenfoque.
 * 2) Intro (GSAP): el ícono "D" sale de detrás de la palabra, da una vuelta de 360° en arco
 *    y encaja a la izquierda con rebote, destello y una onda expansiva.
 * 3) Después, cada pocos segundos (y al pasar el mouse) el ícono gira sobre su eje.
 *
 * La intro corre una vez por sesión y se saltea con clic, toque o tecla. Con "reducir
 * movimiento" se muestra el logo final sin animar. Las vueltas se pausan si el logo
 * no está a la vista o la pestaña está oculta.
 */
export function HeroLogo() {
  const wrap = useRef<HTMLSpanElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const icon = useRef<HTMLSpanElement>(null);
  const sharp = useRef<HTMLSpanElement>(null);
  const blurred = useRef<HTMLSpanElement>(null);
  const flash = useRef<HTMLSpanElement>(null);
  const shock = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("js-motion")) return;
    if (html.classList.contains("reduce-motion")) {
      html.classList.remove("intro-pending");
      return;
    }
    if (!wrap.current || !word.current) return;
    if (ICON_INTRO && [icon, sharp, blurred, flash, shock].some((r) => !r.current)) return;

    let disposed = false;
    let stop: (() => void) | undefined;
    loadGsap()
      .then((gsap) => {
        if (!disposed) stop = run(gsap);
      })
      .catch(() => html.classList.remove("intro-pending"));
    return () => {
      disposed = true;
      stop?.();
    };

    function run(gsap: Gsap) {
      const wordEl = word.current!;
      const dropLetters = Array.from(wordEl.querySelectorAll<HTMLElement>(".wm-letter[data-drop]"));
      const iconEl = icon.current;
      const live: gsap.core.Animation[] = [];
      let loopCall: gsap.core.Tween | null = null;
      let busy = false;
      let visible = true;

      /* ---------- Encaje: rebote, destello y onda expansiva ---------- */
      function snap(tl: gsap.core.Timeline, at: string | number, strength = 1) {
        if (!iconEl) return;
        tl.to(iconEl, { scale: 1, duration: SNAP, ease: "elastic.out(1, 0.5)" }, at);
        tl.fromTo(flash.current!, { opacity: 0, scale: 0.35 }, { opacity: strength, scale: 1.2, duration: 0.18, ease: "power2.out" }, at);
        tl.to(flash.current!, { opacity: 0, scale: 1.6, duration: SNAP - 0.18, ease: "power2.out" }, `${at}+=0.18`);
        tl.fromTo(shock.current!, { opacity: 0.8 * strength, scale: 0.3 }, { opacity: 0, scale: 2.4, duration: 0.95, ease: "power3.out" }, at);
      }

      /* ---------- Gesto en reposo ---------- */
      function scheduleLoop(delay = LOOP_EVERY) {
        loopCall?.kill();
        loopCall = gsap.delayedCall(delay, () => {
          if (visible && !document.hidden) loop();
          else scheduleLoop(1.5);
        });
      }

      function loop() {
        if (busy) return;
        busy = true;
        loopCall?.kill();
        const done = () => {
          busy = false;
          scheduleLoop();
        };
        if (iconEl) {
          const tl = flip(gsap, iconEl);
          tl.fromTo(flash.current!, { opacity: 0, scale: 0.5 }, { opacity: 0.45, scale: 1.1, duration: 0.3, ease: "power2.out", yoyo: true, repeat: 1 }, 0.35);
          tl.eventCallback("onComplete", done);
          live.push(tl);
        } else {
          // Sin ícono: las letras que caen dan un saltito escalonado
          const tl = gsap.timeline({ onComplete: done });
          tl.to(dropLetters, { yPercent: -12, duration: 0.22, ease: "power2.out", stagger: 0.07 }, 0);
          tl.to(dropLetters, { yPercent: 0, duration: 0.5, ease: "bounce.out", stagger: 0.07 }, 0.22);
          tl.set(dropLetters, { clearProps: "transform" });
          live.push(tl);
        }
      }

      /* ---------- Intro (una vez por sesión) ---------- */
      function intro() {
        html.classList.add("intro-running");
        writeStorage(INTRO_KEY, "1", "session");
        busy = true;

        const tl = gsap.timeline({ onComplete: finish, defaults: { ease: "none" } });

        if (iconEl) {
          // Tiempo transcurrido desde la primera pintura: si la carga fue lenta, la vuelta
          // dura menos para no pasarse del presupuesto.
          const paint = performance.getEntriesByType("paint").find((e) => e.name === "first-paint");
          const elapsed = (performance.now() - (paint?.startTime ?? 0)) / 1000;
          const spinDur = Math.min(SPIN_MAX, BUDGET - SNAP - SPIN_DELAY - elapsed);

          const a = iconEl.getBoundingClientRect();
          const b = wordEl.getBoundingClientRect();
          const dx = b.left + b.width / 2 - (a.left + a.width / 2);
          const setIcon = gsap.quickSetter(iconEl, "css") as (v: Record<string, number>) => void;
          const setSharp = gsap.quickSetter(sharp.current!, "opacity");
          const setBlur = gsap.quickSetter(blurred.current!, "opacity");
          const render = (t: number) => {
            const f = introFrame(t, dx, a.height);
            setIcon({ x: f.x, y: f.y, rotation: f.rotation, scale: f.scale, opacity: f.opacity });
            setBlur(f.blur);
            setSharp(1 - f.blur * 0.85);
          };
          gsap.set(iconEl, { willChange: "transform, opacity" });

          if (spinDur >= SPIN_MIN) {
            const state = { t: 0 };
            render(0);
            // Lineal: el recorrido ya se suaviza en introFrame, así la llegada coincide con el encaje.
            tl.to(state, { t: 1, duration: spinDur, ease: "none", onUpdate: () => render(state.t) }, SPIN_DELAY);
          } else {
            // Carga lenta: el ícono entra directo, sin la vuelta.
            gsap.set(iconEl, { opacity: 0, scale: 1.4 });
            tl.to(iconEl, { opacity: 1, scale: 1.12, duration: 0.3, ease: "power3.out" }, 0);
          }
          tl.addLabel("snap");
          snap(tl, "snap");
        } else {
          // Sin ícono, la intro son solo las letras (CSS): se espera a que terminen.
          tl.to({}, { duration: LETTERS_END });
        }

        function finish() {
          if (iconEl) {
            gsap.set(iconEl, { clearProps: "transform,opacity,willChange" });
            gsap.set([sharp.current!, blurred.current!, flash.current!], { clearProps: "opacity,transform" });
          }
          html.classList.remove("intro-pending", "intro-running");
          removeSkip();
          busy = false;
          scheduleLoop(LOOP_FIRST);
        }

        const skip = () => {
          if (tl.progress() >= 1) return;
          html.classList.add("intro-skip");
          tl.progress(1);
        };
        const onKey = (e: KeyboardEvent) => {
          if (e.metaKey || e.ctrlKey || e.altKey) return;
          skip();
        };
        window.addEventListener("pointerdown", skip, { passive: true });
        window.addEventListener("keydown", onKey);
        function removeSkip() {
          window.removeEventListener("pointerdown", skip);
          window.removeEventListener("keydown", onKey);
        }
        live.push(tl);
        return removeSkip;
      }

      const removeSkip = html.classList.contains("intro-pending") ? intro() : undefined;
      if (!removeSkip) scheduleLoop(LOOP_FIRST - 1);

      /* ---------- Pausas y hover ---------- */
      const io = new IntersectionObserver(([e]) => {
        visible = !!e?.isIntersecting;
      });
      io.observe(wordEl);
      const onEnter = (e: PointerEvent) => {
        if (e.pointerType === "mouse" && !html.classList.contains("intro-running")) loop();
      };
      wrap.current!.addEventListener("pointerenter", onEnter);

      return () => {
        removeSkip?.();
        io.disconnect();
        wrap.current?.removeEventListener("pointerenter", onEnter);
        loopCall?.kill();
        live.forEach((a) => a.kill());
        if (iconEl) gsap.set(iconEl, { clearProps: "all" });
        html.classList.remove("intro-running");
      };
    }
  }, []);

  return (
    <span
      ref={wrap}
      className={`hero-logo relative inline-flex items-center ${ICON_INTRO ? "w-[min(86vw,46rem)]" : "w-[min(78vw,34rem)]"}`}
    >
      <span className="sr-only">Debal Studio</span>
      {ICON_INTRO && (
        <span className="relative z-[1] block shrink-0" style={{ width: pct(ICON_W), marginRight: pct(GAP), aspectRatio: `${MARK.width} / ${MARK.height}` }}>
          <span ref={icon} className="hero-icon absolute inset-0 block" aria-hidden="true">
            <span
              ref={shock}
              className="pointer-events-none absolute left-1/2 top-1/2 block aspect-square h-[130%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-accent opacity-0"
            />
            <span
              ref={flash}
              className="pointer-events-none absolute left-1/2 top-1/2 block size-[230%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0"
              style={{ background: "radial-gradient(circle, rgb(0 104 253 / 0.5) 0%, rgb(149 39 238 / 0.16) 38%, transparent 68%)" }}
            />
            <span ref={sharp} className="absolute inset-0 block">
              <Isotype className="h-full w-full" idPrefix="hero" />
            </span>
            <span ref={blurred} className="absolute inset-0 block opacity-0">
              <Isotype className="h-full w-full" idPrefix="hero-blur" blur={10} />
            </span>
          </span>
        </span>
      )}
      <Wordmark layout="stacked" split rootRef={word} className="relative z-[2] shrink-0" style={{ width: pct(WORD.w) }} />
    </span>
  );
}
