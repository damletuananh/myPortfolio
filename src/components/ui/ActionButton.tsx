"use client";

import React from "react";
import { TransitionLink } from "@/components/providers";
import { PlusCross } from "@/components/svg";

export interface ActionButtonProps {
  href?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
  variant?: "primary" | "secondary" | "outline";
  size?: "default" | "small";
  full?: boolean;
  icon?: boolean;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
  children: React.ReactNode;
}

export function ActionButton({
  href,
  onClick,
  variant = "outline",
  size = "default",
  full = false,
  icon = false,
  type = "button",
  disabled = false,
  className = "",
  ariaLabel,
  children,
}: ActionButtonProps) {
  const classes = [
    "button",
    variant === "primary" ? "primary" : variant === "secondary" ? "secondary" : "",
    size === "small" ? "small" : "",
    full ? "full" : "",
    icon ? "icon" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {children}
      {icon ? <PlusCross className="icon" /> : null}
    </>
  );

  if (href) {
    const isExternal = /^(https?:\/\/|mailto:|tel:)/i.test(href);
    const isHttp = /^https?:\/\//i.test(href);

    if (isExternal) {
      return (
        <a
          href={href}
          className={classes}
          aria-label={ariaLabel}
          onClick={onClick}
          target={isHttp ? "_blank" : undefined}
          rel={isHttp ? "noopener noreferrer" : undefined}
        >
          {content}
        </a>
      );
    }

    return (
      <TransitionLink
        href={href}
        className={classes}
        aria-label={ariaLabel}
        onClick={onClick as React.MouseEventHandler<HTMLAnchorElement> | undefined}
      >
        {content}
      </TransitionLink>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick as React.MouseEventHandler<HTMLButtonElement> | undefined}
      className={classes}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
