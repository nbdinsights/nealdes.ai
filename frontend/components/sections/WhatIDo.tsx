"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";

const CARDS = [
  {
    icon: "⚡",
    title: "Translate AI into outcomes",
    body: "I help enterprise buyers understand what AI can realistically do, then build the case to move. Technical depth and business clarity in the same room.",
  },
  {
    icon: "🔨",
    title: "Build as I go",
    body: "Side projects aren't just learning — they're proof of work. I don't pitch things I haven't tried to build.",
  },
  {
    icon: "◈",
    title: "Make complex things legible",
    body: "Model evals, feature engineering, fine-tuning tradeoffs — I can go deep on the technical work and make it land for a C-suite audience.",
  },
];

function DoCard({
  icon,
  title,
  body,
  variants,
}: {
  icon: string;
  title: string;
  body: string;
  variants: Variants;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      variants={variants}
      style={{
        background: "var(--bg-surface)",
        border: "1px solid var(--bg-border)",
        borderTop: "1px solid var(--accent-blue)",
        borderRadius: "12px",
        padding: "28px",
        transition: "box-shadow 0.15s ease",
        boxShadow: hovered ? "0 0 20px rgba(65, 105, 225, 0.08)" : "none",
        height: "100%",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <p style={{ fontSize: "20px", marginBottom: "16px" }}>{icon}</p>
      <h3
        style={{
          fontSize: "16px",
          fontWeight: 600,
          color: "var(--text-primary)",
          marginBottom: "12px",
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontSize: "14px",
          color: "var(--text-muted)",
          lineHeight: 1.65,
        }}
      >
        {body}
      </p>
    </motion.div>
  );
}

export function WhatIDo() {
  const ref = useRef(null);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    setPrefersReduced(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  const inView = useInView(ref, { once: true, margin: "-100px" });

  const item = prefersReduced
    ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } }
    : {
        hidden: { opacity: 0, y: 24 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
      };

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };

  return (
    <section
      id="what-i-do"
      ref={ref}
      style={{
        padding: "100px 64px 100px 48px",
        borderTop: "1px solid var(--bg-border)",
      }}
    >
      <SectionLabel number="03" name="WHAT I DO" />

      <motion.div
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={container}
      >
        {/* Asymmetric bento grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gridTemplateRows: "auto auto",
            gap: "16px",
          }}
        >
          {/* Card 1 — large, top left */}
          <div style={{ gridColumn: "1", gridRow: "1" }}>
            <DoCard icon={CARDS[0].icon} title={CARDS[0].title} body={CARDS[0].body} variants={item} />
          </div>

          {/* Card 2 — top right */}
          <div style={{ gridColumn: "2", gridRow: "1" }}>
            <DoCard icon={CARDS[1].icon} title={CARDS[1].title} body={CARDS[1].body} variants={item} />
          </div>

          {/* Card 3 — full width, horizontal layout */}
          <motion.div
            variants={item}
            style={{ gridColumn: "1 / -1", gridRow: "2" }}
          >
            <div
              style={{
                background: "var(--bg-surface)",
                border: "1px solid var(--bg-border)",
                borderTop: "1px solid var(--accent-blue)",
                borderRadius: "12px",
                padding: "24px 28px",
                display: "flex",
                gap: "32px",
                alignItems: "center",
              }}
            >
              <p style={{ fontSize: "20px", flexShrink: 0 }}>{CARDS[2].icon}</p>
              <div>
                <h3
                  style={{
                    fontSize: "16px",
                    fontWeight: 600,
                    color: "var(--text-primary)",
                    marginBottom: "8px",
                  }}
                >
                  {CARDS[2].title}
                </h3>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--text-muted)",
                    lineHeight: 1.65,
                  }}
                >
                  {CARDS[2].body}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
