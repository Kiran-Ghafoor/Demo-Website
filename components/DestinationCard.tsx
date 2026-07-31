import Link from "next/link";
import { Destination } from "@/lib/types";
import { formatPKR } from "@/lib/utils";

export default function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <Link
      href={`/tours?destination=${destination.slug}`}
      className={`relative flex h-[330px] w-[250px] shrink-0 flex-col justify-end rounded-[20px] bg-gradient-to-br p-5 text-white ${destination.gradient}`}
    >
      <div className="absolute inset-0 rounded-[20px] bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
      <span className="absolute right-4 top-4 z-10 rounded-lg bg-white/15 px-2.5 py-1.5 text-[11px] font-extrabold tracking-wide backdrop-blur">
        {destination.airportCode}
      </span>
      <h3 className="relative z-10 text-[21px] font-bold">{destination.name}</h3>
      <p className="relative z-10 mt-1 text-[13px] opacity-85">
        {destination.packageCount} packages from {formatPKR(destination.priceFrom)}
      </p>
    </Link>
  );
}
