type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
};

/**
 * Consistent section hierarchy for dashboard blocks (portfolio / product polish).
 */
export function SectionHeader({
  eyebrow,
  title,
  description,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={className}>
      <p className="section-eyebrow">{eyebrow}</p>
      <h2 className="section-title mt-2">{title}</h2>
      {description ? (
        <p className="section-desc mt-2 max-w-2xl">{description}</p>
      ) : null}
    </div>
  );
}
