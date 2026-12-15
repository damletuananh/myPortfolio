"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export interface InnerCanvasBoxProps {
  imageSrc?: string;
  respImageSrc?: string;
  videoSrc?: string;
  biggerGrid?: boolean;
  mouseTrigger?: boolean;
  isHero?: boolean;
  delay?: number;
  className?: string;
  innerClassName?: string;
  alt?: string;
  children?: React.ReactNode;
}

export function InnerCanvasBox({
  imageSrc,
  respImageSrc,
  videoSrc,
  biggerGrid = false,
  mouseTrigger = false,
  isHero = false,
  delay,
  className = "",
  innerClassName = "",
  alt,
  children,
}: InnerCanvasBoxProps) {
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;

    const markInview = () => {
      el.classList.add("inview");
    };

    if (isHero) {
      markInview();
      return;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top 95%",
        once: true,
        onEnter: markInview,
        onEnterBack: markInview,
      });

      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        markInview();
      }
    }, innerRef);

    return () => {
      ctx.revert();
    };
  }, [isHero]);

  return (
    <div
      className={`canvasContainer${mouseTrigger ? " mouseTrigger" : ""}${className ? ` ${className}` : ""}`}
    >
      <div
        ref={innerRef}
        className={`innerCanvas${isHero ? " loadCanvasHeaderBlock" : ""}${mouseTrigger ? " mouseTrigger" : ""}${innerClassName ? ` ${innerClassName}` : ""}`}
        data-image-src={imageSrc}
        data-resp-image-src={respImageSrc}
        data-video-src={videoSrc}
        data-bigger-grid={biggerGrid ? "true" : undefined}
        data-delay={delay !== undefined ? String(delay) : undefined}
        role={alt ? "img" : undefined}
        aria-label={alt}
      >
        {imageSrc ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            className="innerCanvasFallback"
            src={imageSrc}
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
          />
        ) : null}
        {children}
      </div>
    </div>
  );
}
