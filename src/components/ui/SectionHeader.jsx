export default function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-8">
      {eyebrow ? (
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-amber-300/80">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mb-3 text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
      {subtitle ? <p className="max-w-2xl text-white/70">{subtitle}</p> : null}
    </div>
  );
}