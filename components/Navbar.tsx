"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/tours", label: "Tours" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3">
      <div className="mx-auto max-w-[992px]">
        <div className="flex h-14 items-center justify-between rounded-full border border-teal/20 bg-offwhite px-5 shadow-[0_8px_30px_-8px_rgba(10,126,132,0.4),0_0_25px_rgba(10,126,132,0.25)]">
          <Link href="/" className="flex items-center" aria-label="Baig Tours Pakistan home">
            <img src="/images/codecelix_logo_final.jpeg" alt="Baig Tours Pakistan" className="h-[52px] w-auto" />
          </Link>

          <nav className="hidden gap-7 md:flex" aria-label="Primary">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`relative text-[14px] font-semibold transition-colors hover:text-slate ${
                  isActive(l.href)
                    ? "text-slate after:absolute after:-bottom-1.5 after:left-0 after:h-[2.5px] after:w-full after:rounded-full after:bg-teal"
                    : "text-slate/80"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3.5 md:flex">
            <a
              href="tel:+923095421530"
              className="flex items-center gap-2 rounded-full border border-teal/50 px-4 py-2 text-sm font-semibold text-teal"
            >
              <Phone size={14} /> +92 309 5421530
            </a>
            <Link
              href="/tours"
              className="rounded-full bg-teal px-5 py-2 text-sm font-bold text-white transition-colors hover:bg-teal-dark"
            >
              Plan My Trip →
            </Link>
          </div>

          <button
            className="text-slate md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>

        {open && (
          <div className="mt-2 rounded-[22px] border border-teal/20 bg-offwhite px-6 py-5 shadow-[0_8px_30px_-8px_rgba(10,126,132,0.4),0_0_25px_rgba(10,126,132,0.25)] md:hidden">
            <nav className="flex flex-col gap-4" aria-label="Mobile">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`text-[15px] font-semibold ${
                    isActive(l.href)
                      ? "text-teal underline decoration-teal underline-offset-4"
                      : "text-slate/85"
                  }`}
                >
                  {l.label}
                </Link>
              ))}
              <Link href="/tours" className="mt-2 rounded-full bg-teal px-5 py-3 text-center text-sm font-bold text-white">
                Plan My Trip →
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
