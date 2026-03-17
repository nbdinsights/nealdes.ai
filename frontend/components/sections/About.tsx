"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";

const BIO = `Engineering background. Deep interest in how AI systems are designed, composed, and deployed at scale — not just the models, but the systems around them. Building things on the side keeps me honest about what the technology can actually do.`;

const INTERESTS = [
  "Agentic system design",
  "LLM evals",
  "Fine-tuning",
  "Alignment",
  "Feature engineering",
  "Applied ML",
  "Building in public",
];

const TIMELINE = [
  { year: "2018", label: "Engineering foundations" },
  { year: "2021", label: "Entered AI/ML space" },
  { year: "2023", label: "Pre-sales, enterprise AI" },
  { year: "Now", label: "Building at the frontier" },
];

export function About() {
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
      id="about"
      ref={ref}
      style={{
        minHeight: "80vh",
        padding: "100px 64px 100px 48px",
        borderTop: "1px solid var(--bg-border)",
      }}
    >
      <SectionLabel number="02" name="ABOUT" />

      <motion.div
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={container}
        style={{ display: "flex", gap: "80px", alignItems: "flex-start" }}
        className="flex-col md:flex-row"
      >
        {/* Left — bio + interests */}
        <div style={{ flex: "0 0 58%", maxWidth: "520px" }}>
          <motion.p
            variants={item}
            style={{
              fontSize: "16px",
              color: "var(--text-primary)",
              lineHeight: 1.75,
              marginBottom: "40px",
            }}
          >
            {BIO}
          </motion.p>

          {/* Interests */}
          <motion.div variants={item}>
            <p
              className="font-mono mb-3"
              style={{
                fontSize: "var(--text-micro)",
                color: "var(--text-muted)",
                letterSpacing: "0.08em",
              }}
            >
              INTERESTS /
            </p>
            <div className="flex flex-wrap gap-2">
              {INTERESTS.map((interest) => (
                <span
                  key={interest}
                  className="font-mono"
                  style={{
                    fontSize: "12px",
                    color: "var(--text-muted)",
                    border: "1px solid var(--bg-border)",
                    background: "var(--bg-surface)",
                    padding: "3px 10px",
                    borderRadius: "3px",
                  }}
                >
                  {interest}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right — timeline */}
        <motion.div variants={item} style={{ flex: 1, paddingTop: "8px" }}>
          <div style={{ position: "relative", paddingLeft: "20px" }}>
            {/* Vertical line */}
            <div
              style={{
                position: "absolute",
                left: 0,
                top: "8px",
                bottom: "8px",
                width: "1px",
                background: "var(--bg-border)",
              }}
            />
            <div className="flex flex-col gap-8">
              {TIMELINE.map(({ year, label }) => (
                <div key={year} style={{ position: "relative" }}>
                  {/* Dot */}
                  <div
                    style={{
                      position: "absolute",
                      left: "-24px",
                      top: "4px",
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      background: "var(--accent-blue)",
                    }}
                  />
                  <p
                    className="font-mono mb-1"
                    style={{
                      fontSize: "var(--text-micro)",
                      color: "var(--accent-blue)",
                    }}
                  >
                    {year}
                  </p>
                  <p
                    style={{
                      fontSize: "14px",
                      color: "var(--text-muted)",
                    }}
                  >
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
