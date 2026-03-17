"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { Project } from "@/lib/types";
import projectsData from "@/data/projects.json";

const projects = projectsData as Project[];

function ProjectCard({ project, variants }: { project: Project; variants: Variants }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      variants={variants}
      style={{
        background: "var(--bg-surface)",
        border: `1px solid ${hovered ? "rgba(255,255,255,0.1)" : "var(--bg-border)"}`,
        borderRadius: "12px",
        padding: "24px",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        transition: "border-color 0.15s ease, box-shadow 0.15s ease",
        boxShadow: hovered ? "0 0 20px rgba(65, 105, 225, 0.08)" : "none",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <h3 style={{ fontSize: "16px", fontWeight: 600, color: "var(--text-primary)" }}>
          {project.name}
        </h3>
        <StatusBadge status={project.status} />
      </div>

      {/* Description */}
      <p style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.6 }}>
        {project.description}
      </p>

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Stack tags */}
      <div className="flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="font-mono"
            style={{
              fontSize: "11px",
              color: "var(--text-dim)",
              border: "1px solid var(--bg-border)",
              padding: "2px 8px",
              borderRadius: "3px",
              letterSpacing: "0.04em",
            }}
          >
            {tech.toUpperCase()}
          </span>
        ))}
      </div>

      {/* Links */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        {project.github ? (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: "13px",
              color: "var(--text-muted)",
              textDecoration: "none",
              transition: "color 0.15s ease",
            }}
            onMouseEnter={(e) =>
              ((e.target as HTMLElement).style.color = "var(--text-primary)")
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.color = "var(--text-muted)")
            }
          >
            GitHub →
          </a>
        ) : (
          <span />
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: "13px",
              color: "var(--text-muted)",
              textDecoration: "none",
              transition: "color 0.15s ease",
            }}
            onMouseEnter={(e) =>
              ((e.target as HTMLElement).style.color = "var(--text-primary)")
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.color = "var(--text-muted)")
            }
          >
            Live Demo →
          </a>
        )}
      </div>
    </motion.div>
  );
}

export function Projects() {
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
      id="projects"
      ref={ref}
      style={{
        padding: "100px 64px 100px 48px",
        borderTop: "1px solid var(--bg-border)",
      }}
    >
      <SectionLabel number="04" name="PROJECTS" />

      <motion.div
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={container}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
          gap: "20px",
        }}
      >
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} variants={item} />
        ))}
      </motion.div>
    </section>
  );
}
