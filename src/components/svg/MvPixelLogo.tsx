"use client";

import { useEffect, useState } from "react";

/**
 * 4-frame strictly 1-color monochrome Vietnamese grass dog ("Cún") pixel emblem (`viewBox="0 0 189 117"`).
 * Unified boundary-traced 21x13 (9px cell) paths with negative-space eye & collar cutouts (`evenodd`).
 */
const MV_PIXEL_FRAMES = [
  // Frame 0: Rest / Alert — proud standing Cún, crisp eye & diagonal collar cutout
  "M9,36H18V27H36V45H27V54H36V63H45V72H54V63H81V54H90V36H99V9H108V18H117V27H126V9H135V18H144V27H153V36H171V54H135V63H144V72H153V81H144V90H135V99H126V108H135V117H108V90H72V99H63V117H45V90H36V81H27V72H18V54H9ZM99,54V63H108V72H117V81H126V72H117V63H108V54ZM126,36V45H135V36Z",
  // Frame 1: Hop / Wag Up — body lifts 1 cell (9px), leaping legs extend 18px, tail wags high, collar shifts
  "M18,27H27V18H45V36H36V54H45V63H54V54H81V45H90V27H99V0H108V9H117V18H126V0H135V9H144V18H153V27H171V45H135V54H144V63H153V72H144V81H135V99H144V108H117V90H108V81H72V90H54V108H27V99H36V90H45V81H36V72H27V54H18ZM99,45V54H108V72H126V63H117V54H108V45ZM126,27V36H135V27Z",
  // Frame 2: Bound / Forward Pep — steps +1 cell forward at rest height, tail swings forward, collar crease flips
  "M36,36H45V27H63V45H54V63H63V72H72V63H90V54H99V36H108V9H117V18H126V27H135V9H144V18H153V27H162V36H180V54H153V72H162V81H153V90H144V99H135V108H144V117H117V90H81V99H72V108H81V117H54V90H45V81H36ZM117,54V72H126V81H135V72H126V54ZM135,36V45H144V36Z",
  // Frame 3: Hop-Return — bouncy mid-hop return completing the loop
  "M9,27H18V18H36V36H27V45H36V54H45V63H63V54H90V45H99V27H108V0H117V9H126V18H135V0H144V9H153V18H162V27H180V45H144V54H153V63H162V72H153V81H135V90H126V99H135V108H108V81H81V90H72V108H54V81H45V72H27V63H18V45H9ZM108,45V54H117V63H126V72H135V63H126V54H117V45ZM135,27V36H144V27Z",
] as const;

export interface MvPixelLogoProps {
  className?: string;
  secondary?: boolean;
  animateFrames?: boolean;
}

export function MvPixelLogo({
  className = "",
  secondary = false,
  animateFrames = false,
}: MvPixelLogoProps) {
  const [activeFrame, setActiveFrame] = useState(0);

  useEffect(() => {
    if (!animateFrames) {
      return;
    }

    let step = 0;
    const sequence = [0, 1, 2, 3, 0, 0, 0];
    const id = window.setInterval(() => {
      step = (step + 1) % sequence.length;
      setActiveFrame(sequence[step]);
    }, 165);

    return () => window.clearInterval(id);
  }, [animateFrames]);

  const displayedFrame = animateFrames ? activeFrame : 0;
  const bodyFill = secondary ? "#E6C24E" : "#1A2B1E";

  return (
    <svg
      viewBox="0 0 189 117"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`MVLogo ${secondary ? "MVLogo--secondary" : ""} ${className}`.trim()}
      aria-label="Dam Le Tuan Anh — Vietnamese Grass Dog Pixel Emblem (Cún)"
      role="img"
    >
      {MV_PIXEL_FRAMES.map((pathData, index) => (
        <g
          key={index}
          className={`MVLogo-${index + 1}`}
          style={{ opacity: displayedFrame === index ? 1 : 0 }}
        >
          <path
            className="mv-body"
            d={pathData}
            fill={bodyFill}
            fillRule="evenodd"
            clipRule="evenodd"
          />
        </g>
      ))}
    </svg>
  );
}
