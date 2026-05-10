interface FailureCardProps {
  title: string;
  year: string;
  severity: "critical" | "severe" | "systemic";
  children: React.ReactNode;
  verdict: string;
  tags?: string[];
}

const SEV = {
  critical: { card: "fcard--critical", badge: "badge--critical", label: "Critical" },
  severe:   { card: "fcard--severe",   badge: "badge--severe",   label: "Severe" },
  systemic: { card: "fcard--systemic", badge: "badge--systemic", label: "Systemic" },
};

export function FailureCard({ title, year, severity, children, verdict, tags = [] }: FailureCardProps) {
  const s = SEV[severity];
  return (
    <article className={`fcard ${s.card}`}>
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
        <h3 className="fcard-title flex-1 min-w-0">{title}</h3>
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className={`badge ${s.badge}`}>{s.label}</span>
          <span className="year-badge">{year}</span>
        </div>
      </div>

      {/* Tags */}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {tags.map((t) => (
            <span key={t} className="tag-pill">{t}</span>
          ))}
        </div>
      )}

      {/* Body */}
      <div className="fcard-body">{children}</div>

      {/* Verdict */}
      <div className="verdict-block">
        <span className="verdict-label">Verdict:</span>
        {verdict}
      </div>
    </article>
  );
}
