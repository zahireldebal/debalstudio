"use client";

import { useRef } from "react";
import { Isotype } from "./Isotype";
import { Wordmark } from "./Wordmark";
import { loadGsap } from "@/components/motion/gsap";
import { flip } from "@/components/intro/spin";

/** Logo de la navbar. Al pasar el mouse, el ícono "D" da una vuelta sobre su eje. */
export function NavLogo({ href, label }: { href: string; label: string }) {
  const icon = useRef<HTMLSpanElement>(null);
  const running = useRef(false);

  const play = async () => {
    const html = document.documentElement;
    if (running.current || !icon.current || html.classList.contains("reduce-motion")) return;
    running.current = true;
    const gsap = await loadGsap();
    flip(gsap, icon.current, { duration: 0.95, lift: 1.1 }).eventCallback("onComplete", () => {
      running.current = false;
    });
  };

  return (
    <a
      href={href}
      aria-label={label}
      className="group flex min-h-11 items-center gap-2.5 rounded-lg"
      onPointerEnter={(e) => e.pointerType === "mouse" && void play()}
    >
      <span ref={icon} className="block shrink-0">
        <Isotype className="size-8 sm:size-9" idPrefix="nav" />
      </span>
      <Wordmark layout="inline" className="h-[13px] sm:h-[15px]" />
    </a>
  );
}
