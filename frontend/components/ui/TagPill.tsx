interface TagPillProps {
  label: string;
}

export function TagPill({ label }: TagPillProps) {
  return (
    <span
      className="font-mono inline-block px-2 py-0.5 rounded-sm"
      style={{
        fontSize: "var(--text-micro)",
        color: "var(--text-muted)",
        border: "1px solid var(--bg-border)",
        background: "var(--bg-surface)",
        letterSpacing: "0.04em",
      }}
    >
      {label.toUpperCase()}
    </span>
  );
}
