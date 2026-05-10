interface PullquoteProps {
  quote: string;
  attribution?: string;
}

export function Pullquote({ quote, attribution }: PullquoteProps) {
  return (
    <blockquote className="pullquote">
      <p className="font-[family-name:var(--font-display)] font-bold text-[clamp(17px,2.8vw,23px)] leading-snug text-[--color-ink] dark:text-[--color-chalk]">
        {quote}
      </p>
      {attribution && (
        <cite className="block mt-3 not-italic font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[--color-ink-faint] dark:text-[--color-chalk-faint]">
          — {attribution}
        </cite>
      )}
    </blockquote>
  );
}
