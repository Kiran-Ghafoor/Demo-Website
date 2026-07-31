export default function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
}) {
  return (
    <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
      <div>
        <div className="mb-3.5 flex items-center gap-2.5 text-[12.5px] font-bold uppercase tracking-[0.14em] text-teal">
          <span className="h-0.5 w-6.5 bg-teal" />
          {eyebrow}
        </div>
        <h2 className="max-w-[640px] text-[clamp(30px,4vw,46px)] font-medium leading-[1.08] text-teal">{title}</h2>
      </div>
      {description && <p className="max-w-[360px] text-[15.5px] text-slate">{description}</p>}
    </div>
  );
}
