"use client";

import { useState } from "react";

interface AccentButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  fullWidth?: boolean;
  variant?: "outline" | "filled";
}

export function AccentButton({
  children,
  onClick,
  type = "button",
  disabled = false,
  fullWidth = false,
  variant = "outline",
}: AccentButtonProps) {
  const [hovered, setHovered] = useState(false);

  const baseStyle: React.CSSProperties = {
    padding: "10px 24px",
    border: "1px solid var(--accent-blue)",
    borderRadius: "4px",
    cursor: disabled ? "not-allowed" : "pointer",
    fontFamily: "var(--font-inter)",
    fontSize: "14px",
    fontWeight: 600,
    letterSpacing: "0.02em",
    transition: "all 0.15s ease",
    width: fullWidth ? "100%" : undefined,
    opacity: disabled ? 0.5 : 1,
  };

  const outlineStyle: React.CSSProperties = {
    ...baseStyle,
    background: hovered ? "var(--accent-blue)" : "transparent",
    color: hovered ? "var(--bg-primary)" : "var(--accent-blue)",
  };

  const filledStyle: React.CSSProperties = {
    ...baseStyle,
    background: hovered
      ? "rgba(65, 105, 225, 0.85)"
      : "var(--accent-blue)",
    color: "var(--bg-primary)",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={variant === "outline" ? outlineStyle : filledStyle}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
    </button>
  );
}
