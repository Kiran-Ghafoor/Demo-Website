import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Baig Tours Pakistan, our story, and our founder Abdullah Baig.",
};

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-[1240px] px-6 py-20">
      <div className="mb-14 max-w-[640px]">
        <div className="mb-3.5 flex items-center gap-2.5 text-[12.5px] font-bold uppercase tracking-[0.14em] text-teal">
          <span className="h-0.5 w-6.5 bg-teal" />
          About Baig Tours
        </div>
        <h1 className="text-[clamp(30px,4vw,46px)] font-medium leading-[1.08] text-teal">
          Trips that make <em className="font-serif italic text-teal-bright">stories</em>, planned by people who love the road.
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-14 md:grid-cols-2">
        <div>
          <h2 className="mb-3 text-[20px] font-bold text-slate">Our Mission</h2>
          <p className="text-[15px] leading-relaxed text-slate">
            To make premium, dependable travel across Pakistan and beyond accessible to every traveller — with transparent pricing and real support from booking to return.
          </p>
        </div>
        <div>
          <h2 className="mb-3 text-[20px] font-bold text-slate">Our Vision</h2>
          <p className="text-[15px] leading-relaxed text-slate">
            To become Pakistan&apos;s most trusted name in tour and travel, known for service that matches international standards.
          </p>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-1 items-center gap-12 rounded-[28px] bg-white p-10 md:grid-cols-[0.8fr_1fr]">
        <div className="aspect-[4/5] w-full rounded-2xl bg-gradient-to-br from-teal-bright to-teal-dark" />
        <div>
          <h2 className="text-[26px] font-medium text-slate">Abdullah Baig, Founder &amp; CEO</h2>
          <p className="mt-4 font-serif text-[17px] italic leading-relaxed text-slate/85">
            &quot;We don&apos;t just move people from one city to another — we build the trip they&apos;ll talk about for years.&quot;
          </p>
          <p className="mt-5 text-[14.5px] leading-relaxed text-slate">
            Abdullah leads Baig Tours Pakistan with a focus on trusted, comfortable travel nationwide — from group tours across the north to international getaways.
          </p>
        </div>
      </div>
    </section>
  );
}
