"use client";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      className="py-8 px-8 flex items-center justify-between"
      style={{ borderTop: "1px solid var(--bg-border)" }}
    >
      <p
        className="font-mono"
        style={{ fontSize: "var(--text-micro)", color: "var(--text-dim)" }}
      >
        © {year} Neal Desai
      </p>
      <div className="flex gap-6">
        <a
          href="https://github.com/nbdinsights"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono"
          style={{
            fontSize: "var(--text-micro)",
            color: "var(--text-dim)",
            textDecoration: "none",
            transition: "color 0.15s ease",
          }}
          onMouseEnter={(e) =>
            ((e.target as HTMLElement).style.color = "var(--text-muted)")
          }
          onMouseLeave={(e) =>
            ((e.target as HTMLElement).style.color = "var(--text-dim)")
          }
        >
          GitHub
        </a>
        <a
          href="https://linkedin.com/in/nealdesai"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono"
          style={{
            fontSize: "var(--text-micro)",
            color: "var(--text-dim)",
            textDecoration: "none",
            transition: "color 0.15s ease",
          }}
          onMouseEnter={(e) =>
            ((e.target as HTMLElement).style.color = "var(--text-muted)")
          }
          onMouseLeave={(e) =>
            ((e.target as HTMLElement).style.color = "var(--text-dim)")
          }
        >
          LinkedIn
        </a>
      </div>
    </footer>
  );
}
