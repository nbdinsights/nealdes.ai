type Status = "live" | "wip" | "archived";

const styles: Record<Status, { color: string; bg: string; label: string }> = {
  live: {
    color: "#3a7a4a",
    bg: "rgba(58, 122, 74, 0.12)",
    label: "Live",
  },
  wip: {
    color: "var(--accent-amber)",
    bg: "rgba(200, 155, 60, 0.12)",
    label: "WIP",
  },
  archived: {
    color: "var(--text-muted)",
    bg: "rgba(90, 90, 112, 0.12)",
    label: "Archived",
  },
};

export function StatusBadge({ status }: { status: Status }) {
  const s = styles[status];
  return (
    <span
      className="font-mono inline-block px-2 py-0.5 rounded-sm"
      style={{
        fontSize: "var(--text-micro)",
        color: s.color,
        background: s.bg,
        border: `1px solid ${s.color}40`,
        letterSpacing: "0.04em",
      }}
    >
      {s.label}
    </span>
  );
}
