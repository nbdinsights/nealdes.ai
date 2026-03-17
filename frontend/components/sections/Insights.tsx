"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { Insight } from "@/lib/types";

interface Props {
  insights: Insight[];
}

function InsightCard({ insight, variants }: { insight: Insight; variants: Variants }) {
  return (
    <motion.div
      variants={variants}
      style={{
        background: "var(--bg-surface)",
        border: "1px solid var(--bg-border)",
        borderLeft: "2px solid rgba(65, 105, 225, 0.4)",
        borderRadius: "16px",
        padding: "28px 32px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "14px",
        }}
      >
        <span
          className="font-mono"
          style={{
            fontSize: "11px",
            color: "var(--text-muted)",
            border: "1px solid var(--bg-border)",
            background: "var(--bg-surface)",
            padding: "3px 10px",
            borderRadius: "3px",
          }}
        >
          {insight.tag}
        </span>
        <span
          className="font-mono"
          style={{
            fontSize: "var(--text-micro)",
            color: "var(--text-dim)",
          }}
        >
          {insight.date}
        </span>
      </div>
      <h3
        style={{
          fontSize: "18px",
          fontWeight: 600,
          color: "var(--text-primary)",
          marginBottom: "14px",
          lineHeight: 1.4,
        }}
      >
        {insight.title}
      </h3>
      <p
        style={{
          fontSize: "15px",
          color: "var(--text-muted)",
          lineHeight: 1.7,
        }}
      >
        {insight.body}
      </p>
    </motion.div>
  );
}

export function Insights({ insights }: Props) {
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
      id="insights"
      ref={ref}
      style={{
        padding: "100px 64px 100px 48px",
        borderTop: "1px solid var(--bg-border)",
      }}
    >
      <SectionLabel number="05" name="THINKING" />

      <motion.div
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={container}
        style={{ display: "flex", flexDirection: "column", gap: "16px" }}
      >
        {insights.map((insight) => (
          <InsightCard key={insight.slug} insight={insight} variants={item} />
        ))}
      </motion.div>
    </section>
  );
}
