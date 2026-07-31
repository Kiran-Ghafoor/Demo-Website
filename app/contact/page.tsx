import type { Metadata } from "next";
import { Phone, Mail, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Baig Tours Pakistan by phone, email, or WhatsApp.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-[1240px] px-6 py-20">
      <div className="mb-14 max-w-[560px]">
        <div className="mb-3.5 flex items-center gap-2.5 text-[12.5px] font-bold uppercase tracking-[0.14em] text-teal">
          <span className="h-0.5 w-6.5 bg-teal" />
          Get In Touch
        </div>
        <h1 className="text-[clamp(30px,4vw,46px)] font-medium leading-[1.08] text-teal">
          Let&apos;s plan your <em className="font-serif italic text-teal-bright">next</em> trip.
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-14 md:grid-cols-2">
        <form className="space-y-5">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-[13px] font-semibold text-slate">Name</label>
            <input id="name" name="name" type="text" required className="w-full rounded-xl border border-line px-4 py-3 text-[14.5px] outline-none focus:border-teal" />
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="phone" className="mb-1.5 block text-[13px] font-semibold text-slate">Phone</label>
              <input id="phone" name="phone" type="tel" required className="w-full rounded-xl border border-line px-4 py-3 text-[14.5px] outline-none focus:border-teal" />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-[13px] font-semibold text-slate">Email</label>
              <input id="email" name="email" type="email" required className="w-full rounded-xl border border-line px-4 py-3 text-[14.5px] outline-none focus:border-teal" />
            </div>
          </div>
          <div>
            <label htmlFor="subject" className="mb-1.5 block text-[13px] font-semibold text-slate">Subject</label>
            <input id="subject" name="subject" type="text" className="w-full rounded-xl border border-line px-4 py-3 text-[14.5px] outline-none focus:border-teal" />
          </div>
          <div>
            <label htmlFor="message" className="mb-1.5 block text-[13px] font-semibold text-slate">Message</label>
            <textarea id="message" name="message" rows={5} required className="w-full rounded-xl border border-line px-4 py-3 text-[14.5px] outline-none focus:border-teal" />
          </div>
          <button type="submit" className="rounded-full bg-navy px-7 py-3.5 text-[14.5px] font-bold text-white transition-colors hover:bg-navy/90">
            Send Message
          </button>
        </form>

        <div className="space-y-5">
          <div className="flex items-start gap-3.5 rounded-2xl border border-line p-5">
            <Phone className="mt-0.5 text-teal" size={20} />
            <div>
              <div className="text-[13px] font-bold text-slate">Phone</div>
              <div className="text-[14px] text-slate">+92 309 5421530</div>
            </div>
          </div>
          <div className="flex items-start gap-3.5 rounded-2xl border border-line p-5">
            <Mail className="mt-0.5 text-teal" size={20} />
            <div>
              <div className="text-[13px] font-bold text-slate">Email</div>
              <div className="text-[14px] text-slate">info@baigtours.pk</div>
            </div>
          </div>
          <div className="flex items-start gap-3.5 rounded-2xl border border-line p-5">
            <MapPin className="mt-0.5 text-teal" size={20} />
            <div>
              <div className="text-[13px] font-bold text-slate">Office</div>
              <div className="text-[14px] text-slate">Islamabad, Pakistan</div>
            </div>
          </div>
          <div className="h-[220px] w-full rounded-2xl bg-line" aria-label="Map placeholder" />
        </div>
      </div>
    </section>
  );
}
