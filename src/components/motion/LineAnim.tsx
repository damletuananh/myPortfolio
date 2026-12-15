"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export interface LineAnimProps {
  secondary?: boolean;
  className?: string;
  delay?: number;
}

export function LineAnim({
  secondary = false,
  className = "",
  delay = 0,
}: LineAnimProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let timer: number | null = null;
    let activated = false;

    const activate = () => {
      if (activated) return;
      activated = true;
      if (delay > 0) {
        timer = window.setTimeout(
          () => el.classList.add("inview"),
          delay * 1000
        );
      } else {
        el.classList.add("inview");
      }
    };

    const checkImmediate = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        activate();
      }
    };

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top 92%",
        once: true,
        onEnter: activate,
        onEnterBack: activate,
      });

      checkImmediate();
    }, ref);

    window.addEventListener("portfolio:page-ready", checkImmediate);

    return () => {
      window.removeEventListener("portfolio:page-ready", checkImmediate);
      if (timer !== null) window.clearTimeout(timer);
      ctx.revert();
    };
  }, [delay]);

  return (
    <div
      ref={ref}
      className={`lineAnim${secondary ? " secondary" : ""}${className ? ` ${className}` : ""}`}
      aria-hidden="true"
    >
      <div className="innerLine" />
    </div>
  );
}
