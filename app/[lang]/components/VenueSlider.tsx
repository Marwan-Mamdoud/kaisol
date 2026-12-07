"use client";

import { useRef } from "react";
import Image from "next/image";
import { useLocale } from "next-intl";
import { VENUE_SLUGS, venueGallery } from "../dining/diningSlugs";
import Reveal from "./Reveal";

type Venue = {
  name: string;
  kind: string;
  desc: string;
  serving: string;
  type: string;
  dress: string;
  indoor: string;
  outdoor: string;
};

export function VenueHeader({
  label,
  size = "sm",
}: {
  label: string;
  size?: "sm" | "lg";
}) {
  const sizeClass =
    size === "lg"
      ? "text-sm md:text-base"
      : "text-[11px] md:text-xs";
  return (
    <div className="text-center mb-5 md:mb-6">
      <span
        className={`${sizeClass} uppercase tracking-[0.25em] md:tracking-[0.3em] text-gold font-semibold`}
      >
        {label}
      </span>
    </div>
  );
}

export function VenueSlider({
  venues,
  startIndex,
  borderless = false,
}: {
  venues: Venue[];
  startIndex: number;
  borderless?: boolean;
}) {
  const locale = useLocale();
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.firstElementChild as HTMLElement | null;
    if (!card) return;
    const gap = parseInt(getComputedStyle(track).gap || "16", 10);
    const delta = card.offsetWidth + gap;
    track.scrollBy({ left: dir === "left" ? -delta : delta, behavior: "smooth" });
  };

  return (
    <div className="flex items-center gap-2 md:gap-3 w-full">
      <button
        type="button"
        aria-label="Previous"
        onClick={() => scroll("left")}
        className="hidden md:flex shrink-0 items-center justify-center text-brand hover:text-gold active:scale-95 transition-all duration-300 cursor-pointer"
      >
        <svg className="w-6 h-6 rtl-flip" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <div
        ref={trackRef}
        className="flex-1 flex gap-3 md:gap-4 overflow-x-auto md:overflow-hidden snap-x snap-mandatory scroll-smooth no-scrollbar"
      >
        {venues.map((r, i) => {
          const vi = startIndex + i;
          return (
            <a
              key={VENUE_SLUGS[vi]}
              href={`/${locale}/dining/${VENUE_SLUGS[vi]}`}
              className={`group relative block shrink-0 snap-start aspect-[4/3] w-[48vw] md:w-[calc(50%-8px)] overflow-hidden bg-cream transition-colors duration-500 rounded-none ${borderless ? "" : "border border-gold hover:border-gold"}`}
            >
              <Image
                src={venueGallery(vi)[0]}
                alt={r.name}
                fill
                sizes="(max-width: 768px) 48vw, 50vw"
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand/30 via-transparent to-transparent" />
            </a>
          );
        })}
      </div>
      <button
        type="button"
        aria-label="Next"
        onClick={() => scroll("right")}
        className="hidden md:flex shrink-0 items-center justify-center text-brand hover:text-gold active:scale-95 transition-all duration-300 cursor-pointer"
      >
        <svg className="w-6 h-6 rtl-flip" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}

export default function VenueSliderWithHeader({
  label,
  venues,
  startIndex,
}: {
  label: string;
  venues: Venue[];
  startIndex: number;
}) {
  return (
    <div>
      <Reveal variant="right">
        <VenueHeader label={label} />
      </Reveal>
      <VenueSlider venues={venues} startIndex={startIndex} />
    </div>
  );
}
