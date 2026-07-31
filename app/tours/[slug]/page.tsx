import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MessageCircle, Check, X, Clock } from "lucide-react";
import tours from "@/data/tours.json";
import { Tour } from "@/lib/types";
import { formatPKR } from "@/lib/utils";

export function generateStaticParams() {
  return (tours as Tour[]).map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tour = (tours as Tour[]).find((t) => t.slug === slug);
  if (!tour) return {};
  return {
    title: tour.title,
    description: `${tour.title} — ${tour.durationDays} days in ${tour.destination}, starting from ${formatPKR(tour.discountPrice ?? tour.priceFrom)}.`,
  };
}

export default async function TourDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tour = (tours as Tour[]).find((t) => t.slug === slug);
  if (!tour) return notFound();

  return (
    <>
      <div className={`h-[340px] w-full bg-gradient-to-br ${tour.gradient}`} />

      <section className="mx-auto max-w-[1240px] px-6 py-12">
        <nav className="mb-6 text-[13px] text-slate" aria-label="Breadcrumb">
          <a href="/tours" className="hover:text-teal">Tours</a> / <span className="text-slate">{tour.title}</span>
        </nav>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_360px]">
          <div>
            <span className="rounded-full bg-teal px-3 py-1.5 text-[11px] font-extrabold text-white">{tour.badge}</span>
            <h1 className="mt-4 text-[clamp(28px,3.6vw,42px)] font-medium leading-tight text-teal">{tour.title}</h1>
            <div className="mt-3 flex flex-wrap gap-4 text-[13.5px] font-semibold text-slate">
              <span className="flex items-center gap-1.5"><Clock size={15} /> {tour.durationDays} Days</span>
              <span>{tour.destination}</span>
              <span>{tour.hotelTier}</span>
              <span className="text-teal">★ {tour.rating} ({tour.reviewCount} reviews)</span>
            </div>

            <div className="mt-10">
              <h2 className="mb-4 text-[22px] font-bold text-slate">Highlights</h2>
              <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {tour.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-[14.5px] text-slate">
                    <Check size={16} className="mt-0.5 shrink-0 text-teal" /> {h}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10">
              <h2 className="mb-4 text-[22px] font-bold text-slate">Day-by-Day Itinerary</h2>
              <div className="space-y-4">
                {tour.itinerary.map((day) => (
                  <div key={day.day} className="rounded-2xl border border-line p-5">
                    <div className="text-[12px] font-bold uppercase tracking-wide text-teal">Day {day.day}</div>
                    <h3 className="mt-1 text-[16px] font-bold text-slate">{day.title}</h3>
                    <p className="mt-1.5 text-[14px] text-slate">{day.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div>
                <h3 className="mb-3 text-[16px] font-bold text-slate">Included</h3>
                <ul className="space-y-2">
                  {tour.included.map((i) => (
                    <li key={i} className="flex items-start gap-2 text-[14px] text-slate">
                      <Check size={15} className="mt-0.5 shrink-0 text-teal" /> {i}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-3 text-[16px] font-bold text-slate">Excluded</h3>
                <ul className="space-y-2">
                  {tour.excluded.map((i) => (
                    <li key={i} className="flex items-start gap-2 text-[14px] text-slate">
                      <X size={15} className="mt-0.5 shrink-0 text-danger" /> {i}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10">
              <h2 className="mb-4 text-[22px] font-bold text-slate">Frequently Asked Questions</h2>
              <div className="divide-y divide-line rounded-2xl border border-line">
                {tour.faqs.map((f) => (
                  <details key={f.question} className="group p-5">
                    <summary className="cursor-pointer text-[15px] font-semibold text-slate">{f.question}</summary>
                    <p className="mt-2 text-[14px] text-slate">{f.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky booking card */}
          <aside className="h-fit rounded-[22px] border border-line bg-white p-6 shadow-[0_18px_40px_-22px_rgba(7,95,100,0.22)] lg:sticky lg:top-24">
            {tour.discountPrice && (
              <div className="text-[13px] font-semibold text-slate/70 line-through">{formatPKR(tour.priceFrom)}</div>
            )}
            <div className="font-serif text-[34px] italic text-teal">
              {formatPKR(tour.discountPrice ?? tour.priceFrom)}
              <span className="ml-1.5 font-sans text-[13px] not-italic text-slate">/ person</span>
            </div>

            <a
              href={`/booking?tour=${tour.slug}`}
              className="mt-5 block rounded-full bg-navy py-3.5 text-center text-[14.5px] font-bold text-white transition-colors hover:bg-navy/90"
            >
              Book Now
            </a>
            <a
              href={`https://wa.me/923095421530?text=Hello%20Baig%20Tours%2C%20I'm%20interested%20in%20${encodeURIComponent(tour.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 flex items-center justify-center gap-2 rounded-full border border-navy py-3.5 text-[14.5px] font-bold text-navy transition-colors hover:bg-navy/5"
            >
              <MessageCircle size={17} /> WhatsApp Inquiry
            </a>

            <p className="mt-4 text-center text-[12px] text-slate">Free cancellation up to 48 hours before departure.</p>
          </aside>
        </div>
      </section>
    </>
  );
}
