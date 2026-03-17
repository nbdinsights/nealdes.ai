"use client";

import { useEffect, useState } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { useRef } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { Currently as CurrentlyType } from "@/lib/types";
import fallback from "@/data/currently.json";

const FIELDS: { key: keyof Omit<CurrentlyType, "updated_at">; emoji: string; label: string }[] = [
  { key: "reading", emoji: "📖", label: "READING" },
  { key: "building", emoji: "🔨", label: "BUILDING" },
  { key: "thinking", emoji: "💭", label: "THINKING" },
];

export function Currently() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [data, setData] = useState<CurrentlyType>(fallback);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    setPrefersReduced(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );

    // Fetch live data from API
    fetch("/api/content/currently")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d) setData(d);
      })
      .catch(() => {/* use fallback */});
  }, []);

  const containerVariant: Variants = prefersReduced
    ? {
        hidden: { opacity: 1, y: 0 },
        visible: { opacity: 1, y: 0 },
      }
    : {
        hidden: { opacity: 0, y: 24 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
      };

  return (
    <section
      id="currently"
      ref={ref}
      style={{
        padding: "80px 64px 80px 48px",
        borderTop: "1px solid var(--bg-border)",
      }}
    >
      <SectionLabel number="06" name="CURRENTLY" />

      <motion.div
        initial={prefersReduced ? {} : "hidden"}
        animate={inView ? "visible" : "hidden"}
        variants={containerVariant}
      >
        <div
          style={{
            background: "var(--bg-surface)",
            border: "1px solid var(--bg-border)",
            borderLeft: "2px solid rgba(200, 155, 60, 0.5)",
            borderRadius: "12px",
            padding: "32px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "32px",
          }}
        >
          {FIELDS.map(({ key, emoji, label }) => (
            <div key={key}>
              <p
                className="font-mono flex items-center gap-2 mb-2"
                style={{
                  fontSize: "var(--text-micro)",
                  color: "var(--text-muted)",
                  letterSpacing: "0.08em",
                }}
              >
                {emoji} {label}
              </p>
              <p
                style={{
                  fontSize: "15px",
                  color: "var(--text-primary)",
                  lineHeight: 1.55,
                }}
              >
                {data[key]}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
