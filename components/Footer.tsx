import Link from "next/link";

export default function Footer() {
  return (
    <footer className="px-4 pb-4 pt-10">
      <div className="mx-auto max-w-[1240px] rounded-[28px] border border-teal/20 bg-gradient-to-b from-offwhite to-teal-soft/10 px-6 pt-16 text-slate shadow-[0_8px_30px_-8px_rgba(10,126,132,0.4),0_0_25px_rgba(10,126,132,0.25)]">
        <div className="grid grid-cols-2 gap-10 border-b border-line pb-12 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <div className="mb-4 flex items-center gap-2">
              <svg viewBox="0 0 40 40" width="30" height="30" fill="none" aria-hidden>
                <circle cx="20" cy="16" r="12" fill="#FFFFFF" />
                <path d="M2 34 L14 14 L20 24 L26 12 L38 34 Z" fill="#0A7E84" />
              </svg>
              <span className="text-[16px] font-extrabold text-slate">BAIG TOURS PAKISTAN</span>
            </div>
            <p className="max-w-[260px] text-[13.5px] leading-relaxed opacity-70">
              Trips That Make Stories. Premium tour planning across Pakistan and beyond.
            </p>
            <div className="mt-5 flex gap-2.5">
              <a href="https://www.tiktok.com/@baigtourspakistan1" target="_blank" rel="noopener noreferrer" className="flex h-9 w-9 items-center justify-center rounded-full bg-teal/10 text-xs font-bold text-teal" aria-label="TikTok">TT</a>
              <a href="https://www.instagram.com/baigtour_pakistan_" target="_blank" rel="noopener noreferrer" className="flex h-9 w-9 items-center justify-center rounded-full bg-teal/10 text-xs font-bold text-teal" aria-label="Instagram">IG</a>
            </div>
          </div>

          <div>
            <h5 className="mb-4 text-[13px] font-bold uppercase tracking-wider text-teal">Explore</h5>
            <ul className="space-y-2.5 text-[14px]">
              <li><Link href="/tours?region=Domestic" className="hover:text-teal">Domestic Tours</Link></li>
              <li><Link href="/tours?region=International" className="hover:text-teal">International Tours</Link></li>
              <li><Link href="/tours" className="hover:text-teal">All Packages</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="mb-4 text-[13px] font-bold uppercase tracking-wider text-teal">Company</h5>
            <ul className="space-y-2.5 text-[14px]">
              <li><Link href="/about" className="hover:text-teal">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-teal">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="mb-4 text-[13px] font-bold uppercase tracking-wider text-teal">Contact</h5>
            <ul className="space-y-2.5 text-[14px]">
              <li>+92 309 5421530</li>
              <li>info@baigtours.pk</li>
              <li>Islamabad, Pakistan</li>
            </ul>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2.5 py-6 text-[12.5px]">
          <span>© 2026 Baig Tours Pakistan. All rights reserved.</span>
          <span>Privacy Policy · Terms of Service</span>
        </div>
      </div>
    </footer>
  );
}
