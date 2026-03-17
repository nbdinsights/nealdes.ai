"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { AccentButton } from "@/components/ui/AccentButton";
import { scrollToSection } from "@/lib/utils";
import { useEffect, useState } from "react";

const ParticleNetwork = dynamic(
  () => import("@/components/canvas/ParticleNetwork"),
  { ssr: false }
);

const HEADLINE = "Engineering instincts. AI frontier.";
const SUBLINE =
  "Builder, systems thinker, and technical communicator at the frontier of applied AI.";

export function Hero() {
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    setPrefersReduced(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };

  const item = prefersReduced
    ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } }
    : {
        hidden: { opacity: 0, y: 24 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
      };

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "stretch",
        position: "relative",
      }}
    >
      {/* Left content area — 55% */}
      <motion.div
        className="flex flex-col justify-center"
        style={{ width: "55%", padding: "80px 64px 80px 48px" }}
        initial="hidden"
        animate="visible"
        variants={container}
      >
        {/* Label */}
        <motion.p
          variants={item}
          className="font-mono mb-6"
          style={{
            fontSize: "var(--text-micro)",
            color: "var(--text-muted)",
            letterSpacing: "0.1em",
          }}
        >
          // NEAL DES
        </motion.p>

        {/* Headline */}
        <motion.h1
          variants={item}
          className="font-syne"
          style={{
            fontSize: "var(--text-hero)",
            fontWeight: 800,
            color: "var(--text-primary)",
            letterSpacing: "-0.02em",
            lineHeight: 1.05,
            marginBottom: "24px",
          }}
        >
          {HEADLINE}
        </motion.h1>

        {/* Sub-line */}
        <motion.p
          variants={item}
          className="font-inter"
          style={{
            fontSize: "16px",
            color: "var(--text-muted)",
            maxWidth: "440px",
            lineHeight: 1.6,
            marginBottom: "40px",
          }}
        >
          {SUBLINE}
        </motion.p>

        {/* CTAs */}
        <motion.div variants={item} className="flex items-center gap-8">
          <AccentButton onClick={() => scrollToSection("contact")} variant="outline">
            Get in touch →
          </AccentButton>

          <button
            onClick={() => scrollToSection("projects")}
            className="group flex items-center gap-1 transition-colors"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontFamily: "var(--font-inter)",
              fontSize: "14px",
              color: "var(--text-muted)",
              padding: 0,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color =
                "var(--text-primary)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color = "var(--text-muted)";
            }}
          >
            See my work ↓
          </button>
        </motion.div>
      </motion.div>

      {/* Right canvas area — 45% */}
      <div
        style={{
          width: "45%",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Radial fade mask */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at center, transparent 30%, var(--bg-primary) 80%)",
            zIndex: 1,
            pointerEvents: "none",
          }}
        />
        <ParticleNetwork className="absolute inset-0" />
      </div>
    </section>
  );
}
