import { Link } from "@tanstack/react-router";
import { ArrowRight, Download } from "lucide-react";
import { useCurrency } from "@/lib/currency";
import { brochures } from "@/lib/brochures";
import type { Tour } from "@/lib/data";

export function TourCard({ tour, idx = 0 }: { tour: Tour; idx?: number }) {
  const { formatPrice } = useCurrency();
  const brochurePoster = brochures[tour.slug];
  const cardImage = brochurePoster ?? tour.image;

  return (
    <div className="premium-card group flex flex-col overflow-hidden">
      {/* 3:4 Official Package Brochure Poster Container */}
      <Link
        to="/tours/$slug"
        params={{ slug: tour.slug }}
        className="relative aspect-[3/4] overflow-hidden bg-[#FAF8F3] block"
      >
        {cardImage ? (
          <>
            {brochurePoster && (
              <img
                src={cardImage}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="absolute inset-0 h-full w-full scale-110 object-cover opacity-20 blur-xl"
              />
            )}
            <img
              src={cardImage}
              alt={brochurePoster ? `${tour.title} brochure poster` : tour.title}
              loading="lazy"
              className={`relative h-full w-full img-zoom ${
                brochurePoster ? "object-contain" : "object-cover"
              }`}
            />
          </>
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#F2EEE6] text-[#B98B3C] font-display text-xl">
            {tour.location || tour.title}
          </div>
        )}

        {/* Duration badge on the poster (top right) */}
        <div className="absolute top-3.5 right-3.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#14201B] shadow-sm backdrop-blur">
          {tour.duration}
        </div>

        {/* Category tag on the poster (top left) */}
        <div className="absolute top-3.5 left-3.5 rounded-full bg-[#1E3B33]/90 px-3 py-1 text-[11px] font-semibold tracking-wide text-white uppercase backdrop-blur">
          {tour.category}
        </div>
      </Link>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-4 sm:p-6">
        {/* Title */}
        <h3 className="font-display text-xl sm:text-2xl font-light leading-snug text-[#14201B] transition-colors group-hover:text-[#B98B3C]">
          <Link to="/tours/$slug" params={{ slug: tour.slug }}>
            {tour.title}
          </Link>
        </h3>

        {/* One-line description (max 2 lines) */}
        <p className="mt-2 text-sm text-[#5B6660] leading-relaxed line-clamp-2">
          {tour.desc}
        </p>

        {/* 3 chips: difficulty · group size · route */}
        <div className="mt-4 flex flex-wrap gap-1.5 text-xs text-[#5B6660]">
          <span className="rounded-md bg-[#FAF8F3] px-2.5 py-1 border border-[rgba(20,32,27,0.06)] font-medium">
            {tour.difficulty ?? "Easy"}
          </span>
          <span className="rounded-md bg-[#FAF8F3] px-2.5 py-1 border border-[rgba(20,32,27,0.06)] font-medium truncate max-w-[150px]">
            {tour.groupSize ?? "Private"}
          </span>
          <span className="rounded-md bg-[#FAF8F3] px-2.5 py-1 border border-[rgba(20,32,27,0.06)] font-medium truncate max-w-[160px]">
            {tour.location}
          </span>
        </div>

        {/* Hover link: Download brochure */}
        <div className="mt-3 min-h-[20px]">
          <Link
            to="/tours/$slug"
            params={{ slug: tour.slug }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B98B3C] opacity-100 sm:opacity-0 transition sm:group-hover:opacity-100 hover:underline py-1"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download brochure</span>
          </Link>
        </div>

        {/* Bottom row: Large From $X,XXX and Arrow Button */}
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-[rgba(20,32,27,0.08)]">
          <div>
            <div className="text-[10px] uppercase tracking-wider text-[#5B6660] font-semibold">From</div>
            <div className="font-display text-2xl font-normal text-[#14201B]">
              {formatPrice(tour.price)}
            </div>
          </div>

          <Link
            to="/tours/$slug"
            params={{ slug: tour.slug }}
            aria-label={`View package ${tour.title}`}
            className="grid h-11 w-11 place-items-center rounded-full border border-[rgba(20,32,27,0.15)] bg-white text-[#14201B] transition hover:border-[#B98B3C] hover:bg-[#FAF8F3] hover:text-[#B98B3C]"
          >
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
