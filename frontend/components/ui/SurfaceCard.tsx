"use client";

import { useState } from "react";

interface SurfaceCardProps {
  children: React.ReactNode;
  className?: string;
  accentVariant?: "blue" | "amber" | "none";
  style?: React.CSSProperties;
}

export function SurfaceCard({
  children,
  className,
  accentVariant = "blue",
  style,
}: SurfaceCardProps) {
  const [hovered, setHovered] = useState(false);

  const accentBorder =
    accentVariant === "blue"
      ? "2px solid rgba(65, 105, 225, 0.4)"
      : accentVariant === "amber"
      ? "2px solid rgba(200, 155, 60, 0.5)"
      : "none";

  return (
    <div
      className={className}
      style={{
        background: "var(--bg-surface)",
        border: "1px solid var(--bg-border)",
        borderLeft: accentBorder,
        borderRadius: "12px",
        transition: "border-color 0.15s ease, box-shadow 0.15s ease",
        boxShadow: hovered
          ? "0 0 20px rgba(65, 105, 225, 0.08)"
          : "none",
        ...style,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
    </div>
  );
}
