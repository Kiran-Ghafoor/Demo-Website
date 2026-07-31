import type { Metadata } from "next";
import TourCard from "@/components/TourCard";
import tours from "@/data/tours.json";
import { Tour } from "@/lib/types";

export const metadata: Metadata = {
  title: "Tour Packages",
  description: "Browse domestic and international tour packages from Baig Tours Pakistan.",
};

export default async function ToursPage({
  searchParams,
}: {
  searchParams: Promise<{ region?: string; destination?: string }>;
}) {
  const params = await searchParams;
  const allTours = tours as Tour[];
  const filtered = params.region
    ? allTours.filter((t) => t.region === params.region)
    : allTours;

  return (
    <section className="mx-auto max-w-[1240px] px-6 py-16">
      <div className="mb-10">
        <div className="mb-3.5 flex items-center gap-2.5 text-[12.5px] font-bold uppercase tracking-[0.14em] text-teal">
          <span className="h-0.5 w-6.5 bg-teal" />
          All Packages
        </div>
        <h1 className="text-[clamp(30px,4vw,46px)] font-medium leading-[1.08] text-teal">
          Every trip we&apos;ve <em className="font-serif italic text-teal-bright">planned</em>, in one place.
        </h1>
      </div>

      <div className="mb-8 flex flex-wrap gap-2.5">
        {[
          { label: "All", href: "/tours" },
          { label: "Domestic", href: "/tours?region=Domestic" },
          { label: "International", href: "/tours?region=International" },
        ].map((f) => (
          <a
            key={f.label}
            href={f.href}
            className="rounded-full border border-line px-4.5 py-2 text-[13.5px] font-semibold text-slate hover:border-teal hover:text-teal"
          >
            {f.label}
          </a>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="py-16 text-center text-slate">No packages match this filter yet. Try a different region.</p>
      ) : (
        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {filtered.map((t) => (
            <TourCard key={t.slug} tour={t} />
          ))}
        </div>
      )}
    </section>
  );
}
