"use client";

import { motion } from "framer-motion";
import { Search } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#1AA3AA] via-aqua to-[#075F64]">
      <div className="relative z-[3] mx-auto max-w-[1240px] px-6 pb-[210px] pt-[90px]">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-[12px] font-bold tracking-wider text-white"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-offwhite" />
          PAKISTAN&apos;S PREMIUM TOUR PARTNER
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-[820px] font-serif text-[clamp(42px,6.4vw,82px)] font-medium leading-[0.98] text-white"
        >
          Trips that make<br />
          <em className="text-teal-soft not-italic font-serif italic">stories</em>, not just trips.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-5 max-w-[480px] text-[18px] font-medium text-white/85"
        >
          From the peaks of Hunza to the streets of Istanbul — Baig Tours plans it, books it, and stays with you every step of the way.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 flex flex-wrap gap-3.5"
        >
          <a href="#packages" className="rounded-full bg-white px-6.5 py-3.5 text-[14.5px] font-bold text-navy">
            Explore Packages →
          </a>
          <a href="#" className="rounded-full border-[1.5px] border-white/60 px-6.5 py-3 text-[14.5px] font-bold text-white">
            Talk to a Travel Expert
          </a>
        </motion.div>
      </div>

      <svg
        className="absolute inset-x-0 bottom-0 z-[2] w-full"
        style={{ height: 220 }}
        viewBox="0 0 1440 260"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path d="M0 260 L120 140 L230 210 L340 90 L470 220 L620 60 L760 200 L900 110 L1050 230 L1200 100 L1320 190 L1440 130 L1440 260 Z" fill="#F7F8F8" opacity="0.6" />
        <path d="M0 260 L160 190 L300 240 L430 150 L580 250 L720 120 L880 240 L1010 160 L1160 250 L1300 170 L1440 230 L1440 260 Z" fill="#F7F8F8" />
      </svg>

      <div className="relative z-[4] mx-auto -mt-[150px] max-w-[1240px] px-6">
        <div className="grid grid-cols-1 gap-4 rounded-[22px] border border-line bg-white p-7 shadow-[0_24px_60px_-18px_rgba(7,95,100,0.3)] md:grid-cols-[1.3fr_1fr_1fr_auto] md:gap-0">
          <div className="border-b border-line px-0 pb-4 md:border-b-0 md:border-r md:px-6.5 md:pb-0">
            <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-teal">Destination</label>
            <select className="w-full bg-transparent text-[15.5px] font-semibold text-slate outline-none">
              <option>Where to? — Hunza, Skardu, Dubai...</option>
            </select>
          </div>
          <div className="border-b border-line px-0 pb-4 md:border-b-0 md:border-r md:px-6.5 md:pb-0">
            <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-teal">Travel Date</label>
            <input type="text" placeholder="Add dates" className="w-full bg-transparent text-[15.5px] font-semibold text-slate outline-none" />
          </div>
          <div className="px-0 pb-4 md:px-6.5 md:pb-0">
            <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-teal">Travellers</label>
            <input type="text" placeholder="2 Adults" className="w-full bg-transparent text-[15.5px] font-semibold text-slate outline-none" />
          </div>
          <button className="flex items-center justify-center gap-2 rounded-2xl bg-navy px-7 py-4 text-[15px] font-bold text-white transition-colors hover:bg-navy/90 md:ml-4">
            <Search size={16} /> Search Tours
          </button>
        </div>
      </div>
    </section>
  );
}
