"use client";

import { useEffect, useState } from "react";
import { scrollToSection } from "@/lib/utils";

const sections = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "what-i-do", label: "What I Do" },
  { id: "projects", label: "Projects" },
  { id: "insights", label: "Thinking" },
  { id: "currently", label: "Currently" },
  { id: "contact", label: "Contact" },
];

export function SideRail() {
  const [activeSection, setActiveSection] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const navItems = (
    <nav className="flex flex-col gap-1">
      {sections.map(({ id, label }) => {
        const isActive = activeSection === id;
        return (
          <button
            key={id}
            onClick={() => {
              scrollToSection(id);
              setMenuOpen(false);
            }}
            className="text-left flex items-center gap-2 py-1 transition-colors"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-small)",
              color: isActive ? "var(--text-primary)" : "var(--text-dim)",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "4px 0",
            }}
          >
            <span
              style={{
                display: "inline-block",
                width: "16px",
                height: "1px",
                background: isActive ? "var(--accent-blue)" : "transparent",
                transition: "background 0.2s ease",
                flexShrink: 0,
              }}
            />
            {label}
          </button>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Desktop left rail */}
      <aside
        className="hidden md:flex flex-col justify-between fixed left-0 top-0 h-screen py-10 px-6 z-50"
        style={{ width: "220px", borderRight: "1px solid var(--bg-border)" }}
      >
        {/* Wordmark */}
        <div>
          <p
            className="font-mono mb-10"
            style={{
              fontSize: "var(--text-small)",
              color: "var(--text-muted)",
              letterSpacing: "0.12em",
            }}
          >
            NEAL DES
          </p>
          {navItems}
        </div>

        {/* Social links */}
        <div className="flex flex-col gap-3">
          <a
            href="https://github.com/nbdinsights"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-micro)",
              color: "var(--text-dim)",
              textDecoration: "none",
              letterSpacing: "0.06em",
              transition: "color 0.15s ease",
            }}
            onMouseEnter={(e) =>
              ((e.target as HTMLElement).style.color = "var(--text-muted)")
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.color = "var(--text-dim)")
            }
          >
            GitHub →
          </a>
          <a
            href="https://linkedin.com/in/nealdesai"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-micro)",
              color: "var(--text-dim)",
              textDecoration: "none",
              letterSpacing: "0.06em",
              transition: "color 0.15s ease",
            }}
            onMouseEnter={(e) =>
              ((e.target as HTMLElement).style.color = "var(--text-muted)")
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.color = "var(--text-dim)")
            }
          >
            LinkedIn →
          </a>
        </div>
      </aside>

      {/* Mobile sticky top bar */}
      <header
        className="md:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 py-4"
        style={{
          background: "rgba(3, 3, 5, 0.92)",
          backdropFilter: "blur(8px)",
          borderBottom: "1px solid var(--bg-border)",
        }}
      >
        <p
          className="font-mono"
          style={{
            fontSize: "var(--text-small)",
            color: "var(--text-muted)",
            letterSpacing: "0.12em",
          }}
        >
          NEAL DES
        </p>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: "none", border: "none", cursor: "pointer" }}
          aria-label="Toggle navigation"
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-small)",
              color: "var(--text-muted)",
            }}
          >
            {menuOpen ? "✕" : "☰"}
          </span>
        </button>
      </header>

      {/* Mobile nav drawer */}
      {menuOpen && (
        <div
          className="md:hidden fixed top-14 left-0 right-0 z-40 px-6 py-6"
          style={{
            background: "rgba(3, 3, 5, 0.96)",
            backdropFilter: "blur(8px)",
            borderBottom: "1px solid var(--bg-border)",
          }}
        >
          {navItems}
        </div>
      )}
    </>
  );
}
