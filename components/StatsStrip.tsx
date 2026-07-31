const stats = [
  { value: "12k+", label: "Travellers Hosted" },
  { value: "40+", label: "Destinations Covered" },
  { value: "4.9★", label: "Average Rating" },
  { value: "24/7", label: "WhatsApp Support" },
];

export default function StatsStrip() {
  return (
    <div className="mt-14 bg-aqua py-8">
      <div className="mx-auto grid max-w-[1240px] grid-cols-2 gap-5 px-6 text-center md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label}>
            <div className="font-serif text-[40px] italic text-offwhite">{s.value}</div>
            <div className="mt-0.5 text-[12.5px] font-semibold tracking-wide text-white/65">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
