import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-[640px] flex-col items-center px-6 py-32 text-center">
      <svg viewBox="0 0 40 40" width="56" height="56" fill="none" aria-hidden className="mb-6">
        <circle cx="20" cy="16" r="12" fill="#0A7E84" />
        <path d="M2 34 L14 14 L20 24 L26 12 L38 34 Z" fill="#F7F8F8" />
      </svg>
      <h1 className="font-serif text-[52px] italic text-teal">Off the map.</h1>
      <p className="mt-3 text-[15.5px] text-slate">
        This trip doesn&apos;t exist yet — but plenty of others do. Let&apos;s get you back on route.
      </p>
      <Link href="/" className="mt-8 rounded-full bg-navy px-7 py-3.5 text-[14.5px] font-bold text-white transition-colors hover:bg-navy/90">
        Back to Home
      </Link>
    </section>
  );
}
