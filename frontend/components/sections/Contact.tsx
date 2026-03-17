"use client";

import { useState, useEffect } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { useRef } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AccentButton } from "@/components/ui/AccentButton";

type Status = "idle" | "submitting" | "success" | "error";

export function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    setPrefersReduced(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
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

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
      _honeypot: (form.elements.namedItem("_hp") as HTMLInputElement).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setStatus("success");
      } else if (res.status === 429) {
        const body = await res.json();
        setErrorMsg(
          body?.detail?.message ?? "Too many submissions. Try again later."
        );
        setStatus("error");
      } else {
        setErrorMsg("Something went wrong. Please try again.");
        setStatus("error");
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
      setStatus("error");
    }
  }

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "var(--bg-surface)",
    border: "1px solid var(--bg-border)",
    borderRadius: "6px",
    padding: "12px 16px",
    fontSize: "15px",
    color: "var(--text-primary)",
    fontFamily: "var(--font-inter)",
    outline: "none",
    transition: "border-color 0.15s ease",
  };

  return (
    <section
      id="contact"
      ref={ref}
      style={{
        padding: "100px 64px 120px 48px",
        borderTop: "1px solid var(--bg-border)",
      }}
    >
      <SectionLabel number="07" name="CONTACT" />

      <motion.div
        initial={prefersReduced ? {} : "hidden"}
        animate={inView ? "visible" : "hidden"}
        variants={containerVariant}
        style={{ maxWidth: "480px" }}
      >
        <h2
          className="font-syne"
          style={{
            fontSize: "var(--text-display)",
            fontWeight: 800,
            color: "var(--text-primary)",
            letterSpacing: "-0.01em",
            marginBottom: "12px",
          }}
        >
          Get in touch
        </h2>
        <p
          style={{
            fontSize: "15px",
            color: "var(--text-muted)",
            marginBottom: "40px",
          }}
        >
          Have a project in mind, want to collaborate, or just want to say hello?
        </p>

        {status === "success" ? (
          <p
            style={{
              fontSize: "16px",
              color: "var(--text-primary)",
              padding: "24px 0",
            }}
          >
            Got it — I&apos;ll be in touch.
          </p>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            {/* Honeypot */}
            <input
              name="_hp"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              style={{ display: "none" }}
            />

            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div>
                <label
                  htmlFor="name"
                  className="font-mono"
                  style={{
                    display: "block",
                    fontSize: "var(--text-micro)",
                    color: "var(--text-muted)",
                    marginBottom: "8px",
                    letterSpacing: "0.06em",
                  }}
                >
                  NAME
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  maxLength={100}
                  style={inputStyle}
                  onFocus={(e) =>
                    (e.target.style.borderColor = "var(--accent-blue)")
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor = "var(--bg-border)")
                  }
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="font-mono"
                  style={{
                    display: "block",
                    fontSize: "var(--text-micro)",
                    color: "var(--text-muted)",
                    marginBottom: "8px",
                    letterSpacing: "0.06em",
                  }}
                >
                  EMAIL
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  maxLength={200}
                  style={inputStyle}
                  onFocus={(e) =>
                    (e.target.style.borderColor = "var(--accent-blue)")
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor = "var(--bg-border)")
                  }
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="font-mono"
                  style={{
                    display: "block",
                    fontSize: "var(--text-micro)",
                    color: "var(--text-muted)",
                    marginBottom: "8px",
                    letterSpacing: "0.06em",
                  }}
                >
                  MESSAGE
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  maxLength={2000}
                  rows={5}
                  style={{
                    ...inputStyle,
                    minHeight: "120px",
                    resize: "vertical",
                  }}
                  onFocus={(e) =>
                    (e.target.style.borderColor = "var(--accent-blue)")
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor = "var(--bg-border)")
                  }
                />
              </div>

              {errorMsg && (
                <p style={{ fontSize: "14px", color: "#e05a5a" }}>{errorMsg}</p>
              )}

              <AccentButton
                type="submit"
                disabled={status === "submitting"}
                fullWidth
                variant="filled"
              >
                {status === "submitting" ? "Sending…" : "Send message"}
              </AccentButton>
            </div>
          </form>
        )}
      </motion.div>
    </section>
  );
}
