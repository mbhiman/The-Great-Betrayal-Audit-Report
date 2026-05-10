interface SectionHeaderProps {
  number: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ number, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-10">
      <div className="tricolor max-w-[80px] mb-5">
        <div className="tc-saffron" />
        <div className="tc-white" />
        <div className="tc-navy" />
      </div>
      <div className="flex items-start gap-3">
        <span className="section-number">{number}</span>
        <div>
          <h2 className="section-heading">{title}</h2>
          {subtitle && <p className="section-sub">{subtitle}</p>}
        </div>
      </div>
    </div>
  );
}
