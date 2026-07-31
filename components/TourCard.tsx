import Link from "next/link";
import { MessageCircle, ArrowRight, MapPin, BedDouble } from "lucide-react";
import { Tour } from "@/lib/types";
import { formatPKR } from "@/lib/utils";

export default function TourCard({ tour }: { tour: Tour }) {
  return (
    <div className="rounded-[22px] border border-line bg-white shadow-[0_18px_40px_-22px_rgba(7,95,100,0.22)]">
      <div className={`relative h-[190px] rounded-t-[22px] bg-gradient-to-br ${tour.gradient}`}>
        {tour.badge && (
          <span className="absolute left-3.5 top-3.5 rounded-full bg-teal px-3 py-1.5 text-[11px] font-extrabold text-white">
            {tour.badge}
          </span>
        )}
        <span className="absolute right-3.5 top-3.5 rounded-lg bg-white/85 px-2.5 py-1 text-[11px] font-bold text-teal">
          {tour.airportCode}
        </span>
      </div>

      <div className="pass-divider" />

      <div className="p-5">
        <h3 className="text-[19px] font-bold text-slate">{tour.title}</h3>
        <div className="mt-2 flex gap-3.5 text-[12.5px] font-semibold text-slate">
          <span className="flex items-center gap-1"><MapPin size={13} /> {tour.destination}</span>
          <span className="flex items-center gap-1"><BedDouble size={13} /> {tour.hotelTier}</span>
        </div>

        <div className="mt-4.5 flex items-end justify-between">
          <div>
            {tour.discountPrice && (
              <div className="text-[12px] font-semibold text-slate/70 line-through">{formatPKR(tour.priceFrom)}</div>
            )}
            <div className="font-serif text-[26px] italic text-teal">
              {formatPKR(tour.discountPrice ?? tour.priceFrom)}
              <sub className="ml-1 font-sans text-[12px] not-italic text-slate">/person</sub>
            </div>
          </div>
          <div className="flex gap-2">
            <a
              href={`https://wa.me/923095421530?text=Hello%20Baig%20Tours%2C%20I'm%20interested%20in%20${encodeURIComponent(tour.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy/10 text-navy"
              aria-label={`Ask about ${tour.title} on WhatsApp`}
            >
              <MessageCircle size={18} />
            </a>
            <Link
              href={`/tours/${tour.slug}`}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-white"
              aria-label={`View details for ${tour.title}`}
            >
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
