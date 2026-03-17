interface SectionLabelProps {
  number: string;
  name: string;
}

export function SectionLabel({ number, name }: SectionLabelProps) {
  return (
    <p
      className="font-mono mb-4"
      style={{
        fontSize: "var(--text-micro)",
        color: "var(--text-muted)",
        letterSpacing: "0.08em",
      }}
    >
      // {number}&nbsp;&nbsp;{name}
    </p>
  );
}
