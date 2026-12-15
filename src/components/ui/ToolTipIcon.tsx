"use client";

import React, { useEffect, useRef, useState } from "react";
import { Quotes } from "@phosphor-icons/react/dist/ssr";

export interface ToolTipIconProps {
  label?: string;
  info?: string;
  text?: string;
  light?: boolean;
  small?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export function ToolTipIcon({
  label,
  info,
  text,
  light = false,
  small = false,
  className = "",
  children,
}: ToolTipIconProps) {
  const body = info ?? text ?? children;
  const rootRef = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onOutsidePointer = (event: Event) => {
      if (
        rootRef.current &&
        event.target instanceof Node &&
        !rootRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", onOutsidePointer, {
      passive: true,
    });
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("pointerdown", onOutsidePointer);
      document.removeEventListener("keydown", onEscape);
    };
  }, [open]);

  const handleClick = (event: React.MouseEvent<HTMLSpanElement>) => {
    event.stopPropagation();
    setOpen((prev) => !prev);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLSpanElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      event.stopPropagation();
      setOpen((prev) => !prev);
    } else if (event.key === "Escape") {
      setOpen(false);
    }
  };

  const handleFocus = (event: React.FocusEvent<HTMLSpanElement>) => {
    if (event.currentTarget.matches(":focus-visible")) {
      setOpen(true);
    }
  };

  const handleBlur = () => {
    setOpen(false);
  };

  const handleMouseLeave = () => {
    if (open && !document.documentElement.classList.contains("touch")) {
      setOpen(false);
    }
  };

  const accessibleLabel =
    label && typeof body === "string"
      ? `${label}: ${body}`
      : label || (typeof body === "string" ? body : "Additional credit info");

  return (
    <span
      ref={rootRef}
      role="button"
      tabIndex={0}
      aria-expanded={open}
      aria-label={accessibleLabel}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onMouseLeave={handleMouseLeave}
      className={`toolTipIcon${small ? " small" : ""}${open ? " open" : ""}${className ? ` ${className}` : ""}`}
    >
      <span className="icon-quote" aria-hidden="true">
        <Quotes size="100%" weight="fill" aria-hidden="true" />
      </span>
      <span
        className={`toolTipWrapper${light ? " light" : ""}`}
        style={
          open
            ? {
                opacity: 1,
                transform: "translate(-50%, -0.35em)",
                pointerEvents: "auto",
              }
            : undefined
        }
      >
        {label ? <span className="label">{label}</span> : null}
        <span className="info">{body}</span>
      </span>
    </span>
  );
}
