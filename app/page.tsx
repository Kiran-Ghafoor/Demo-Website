import Hero from "@/components/Hero";
import StatsStrip from "@/components/StatsStrip";
import SectionHeading from "@/components/SectionHeading";
import DestinationCard from "@/components/DestinationCard";
import TourCard from "@/components/TourCard";
import { MessageCircle, ShieldCheck, Wallet, Users } from "lucide-react";
import tours from "@/data/tours.json";
import destinations from "@/data/destinations.json";
import { Tour, Destination, Testimonial } from "@/lib/types";
import Link from "next/link";

const testimonials: Testimonial[] = [
  { name: "Sara Ahmed", city: "Lahore", rating: 5, quote: "The Hunza trip was planned to the minute — hotels, driver, everything. Booked the whole thing over WhatsApp in one evening." },
  { name: "Bilal Khan", city: "Islamabad", rating: 5, quote: "First time using a travel agency for Skardu and it was smoother than planning it myself. Highly recommend for families." },
  { name: "Ayesha Malik", city: "Karachi", rating: 5, quote: "Our Turkey package included everything — flights, hotels, guide. Zero stress, and the coordinator replied within minutes." },
];

const whyChoose = [
  { icon: ShieldCheck, title: "Verified Local Guides", text: "Every route led by guides who know the terrain and the people." },
  { icon: Wallet, title: "Transparent Pricing", text: "No hidden charges. The price you see is the price you pay." },
  { icon: MessageCircle, title: "Real-Time WhatsApp Support", text: "A dedicated coordinator reachable before, during and after your trip." },
  { icon: Users, title: "Group & Family Friendly", text: "Itineraries paced for solo travellers, couples and families alike." },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsStrip />

      <section id="destinations" className="py-24">
        <div className="mx-auto max-w-[1240px] px-6">
          <SectionHeading
            eyebrow="Popular Routes"
            title={<>Pick a peak, a coastline, or a <em className="font-serif italic text-teal-bright">skyline</em>.</>}
            description="Handpicked domestic escapes and international getaways, planned end to end by our local guides."
          />
          <div className="flex gap-5 overflow-x-auto pb-3">
            {(destinations as Destination[]).map((d) => (
              <DestinationCard key={d.slug} destination={d} />
            ))}
          </div>
        </div>
      </section>

      <section id="packages" className="bg-white py-24">
        <div className="mx-auto max-w-[1240px] px-6">
          <SectionHeading
            eyebrow="Featured Packages"
            title={<>Your next trip, <em className="font-serif italic text-teal-bright">boarded</em> and ready.</>}
            description="Every package includes hotel, transport and a dedicated trip coordinator on WhatsApp."
          />
          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {(tours as Tour[]).map((t) => (
              <TourCard key={t.slug} tour={t} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/tours" className="rounded-full bg-navy px-7 py-3.5 text-[14.5px] font-bold text-white transition-colors hover:bg-navy/90">
              View All Packages →
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-[1240px] px-6">
          <SectionHeading
            eyebrow="Why Baig Tours"
            title={<>Booked with a click. <em className="font-serif italic text-teal-bright">Backed</em> all the way.</>}
          />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4">
            {whyChoose.map((w) => (
              <div key={w.title} className="rounded-[18px] border border-line bg-white p-6.5">
                <div className="mb-4 flex h-11.5 w-11.5 items-center justify-center rounded-xl bg-teal/10 text-teal">
                  <w.icon size={22} />
                </div>
                <h4 className="mb-1.5 text-[16px] font-bold text-slate">{w.title}</h4>
                <p className="text-[13.5px] leading-relaxed text-slate">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-offwhite py-24">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-14 px-6 md:grid-cols-[0.85fr_1fr]">
          <div className="rounded-[24px] bg-aqua p-8.5 text-white">
            <div className="aspect-[4/5] w-full rounded-2xl bg-gradient-to-br from-teal-bright to-teal-dark" />
            <p className="mt-4.5 font-serif text-[15.5px] italic leading-relaxed text-white/90">
              &quot;We don&apos;t just move people from one city to another — we build the trip they&apos;ll talk about for years.&quot;
            </p>
            <div className="mt-3.5 text-[15px] font-extrabold">Abdullah Baig</div>
            <div className="text-[12px] font-bold tracking-wide text-teal-soft">FOUNDER &amp; CEO, BAIG TOURS PAKISTAN</div>
          </div>
          <div>
            <div className="mb-3.5 flex items-center gap-2.5 text-[12.5px] font-bold uppercase tracking-[0.14em] text-teal">
              <span className="h-0.5 w-6.5 bg-teal" />
              Our Story
            </div>
            <h2 className="max-w-[500px] text-[clamp(30px,4vw,46px)] font-medium leading-[1.08] text-teal">
              Built by travellers, <em className="font-serif italic text-teal-bright">for</em> travellers.
            </h2>
            <p className="mt-5 max-w-[480px] text-[15.5px] leading-relaxed text-slate">
              Baig Tours Pakistan started with a simple idea: travel across Pakistan should feel as premium and dependable as anywhere in the world. From weekend escapes to Hunza to full international itineraries, our team plans every detail so you can just show up and enjoy the trip.
            </p>
            <div className="mt-8 flex gap-10">
              {[["100%", "Verified Reviews"], ["40+", "Destinations"], ["5★", "Rated Service"]].map(([v, l]) => (
                <div key={l}>
                  <div className="font-serif text-[30px] italic text-teal">{v}</div>
                  <div className="text-[12.5px] font-semibold text-slate">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-[1240px] px-6">
          <SectionHeading eyebrow="Traveller Stories" title={<>What our <em className="font-serif italic text-teal-bright">guests</em> say.</>} />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="rounded-[18px] border border-line bg-white p-6.5">
                <div className="mb-3 text-[14px] text-teal">{"★".repeat(t.rating)}</div>
                <p className="text-[14.5px] leading-relaxed text-slate">&quot;{t.quote}&quot;</p>
                <div className="mt-4.5 flex items-center gap-3">
                  <div className="h-9.5 w-9.5 rounded-full bg-teal" />
                  <div>
                    <div className="text-[13.5px] font-bold text-slate">{t.name}</div>
                    <div className="text-[11.5px] text-slate">{t.city}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-[1240px] px-6">
          <div className="flex flex-wrap items-center justify-between gap-7 rounded-[28px] bg-gradient-to-br from-aqua to-teal-dark p-14 text-white">
            <div>
              <h3 className="max-w-[480px] font-serif text-[34px] italic">Not sure where to go?</h3>
              <p className="mt-2 max-w-[420px] text-[14.5px] opacity-80">
                Message us on WhatsApp and our travel expert will build a custom itinerary for you — free, no obligation.
              </p>
            </div>
            <a
              href="https://wa.me/923095421530"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white px-6 py-3 text-[14.5px] font-bold text-navy transition-colors hover:bg-offwhite"
            >
              Chat on WhatsApp →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
