interface SectionHeaderProps {
  label: string;
}

export function SectionHeader({ label }: SectionHeaderProps) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3">
        {/* Sharp 0px bar — ViscaBarca splits into Blau (#004D98) & Grana (#A50044) */}
        <div className="section-accent-bar w-1.5 h-7 bg-th-btn shrink-0" />
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight uppercase text-th-ink leading-none">
          {label}
        </h2>
        <div className="section-rule flex-1 h-px bg-th-border" />
      </div>
    </div>
  );
}
