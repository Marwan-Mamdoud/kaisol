"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { DayPicker, type DateRange } from "react-day-picker";
import "react-day-picker/style.css";
import { useTranslations, useLocale } from "next-intl";
import Header from "./components/Header";
import { ROOM_SLUGS } from "./accommodation/roomSlugs";
import { RESTAURANT_COUNT } from "./dining/diningSlugs";
import { VenueSlider } from "./components/VenueSlider";
import Footer from "./components/Footer";
import Partners from "./components/Partners";
import Reveal from "./components/Reveal";
import ParallaxImage from "./components/ParallaxImage";

/* Real resort photography */
const IMG = {
  hero: "/home-page-images/main-image-kaisol.png",
  essenceMain: "/home-page-images/see-from-out-side.png",
  essenceInset: "/home-page-images/main-pool.png",
  dining: "/home-page-images/dining.png",
  honeymoon: "/home-page-images/honeymoon-new.jpg",
};
const TESTIMONIAL_IMAGES = [
  "/home-page-images/romance-1.jpg",
  "/home-page-images/romance-21.jpg",
  "/home-page-images/romance-3.jpg",
  "/home-page-images/romance-4.jpg",
];

/* Client / award imagery for the marquee band */
const CLIENT_LOGOS: {
  src: string;
  box: string;
  scale?: string;
  dark?: boolean;
}[] = [
  // TUI badges fill their frame
  { src: "/awards/award-1.png", box: "w-20 md:w-24 h-20 md:h-24" },
  { src: "/awards/award-2.png", box: "w-20 md:w-24 h-20 md:h-24" },
  // Tripadvisor green badge fills its frame
  { src: "/newAwards/IMG-5486-new.png", box: "w-[85px] md:w-[95px] h-32 md:h-32" },
  // Booking.com wordmark sits in a thin band — scale up and widen the box
  { src: "/newAwards/IMG-8589-new.png", box: "w-40 md:w-52 h-20 md:h-24", scale: "scale-[1.6] md:scale-[1.75]" },
  // White text on transparency — inverted (hue-preserved) so words show without a dark tile
  { src: "/newAwards/PHOTO-2025-01-26-13-38-26-new.png", box: "w-20 md:w-20 h-34 md:h-34 ", dark:true },
  { src: "/newAwards/Professional-Printed-Award-TRA-2025-new.png", box: "w-36 md:w-44 h-20 md:h-24 ", dark:true },
  // Tripadvisor 2026 badge + text fills its frame
  { src: "/awards/award-7.png", box: "w-[69px] md:w-[83px] h-20 md:h-24" },
  // Tripadvisor 2025 has transparent margins — slight scale-up
  { src: "/awards/award-8.png", box: "w-20 md:w-24 h-20 md:h-24", scale: "scale-[1.2]" },
  // Travellers' Choice 2023 has large transparent margins — scale up
  { src: "/newAwards/Tripadvisor Travellers’ Choice 2023 ￼-Photoroom.png", box: "w-16 md:w-20 h-20 md:h-24", scale: "scale-[1.35]" },
  // NatGeo Luxury logo is centered with big margins — scale up
  { src: "/awards/award-10.png", box: "w-36 md:w-44 h-20 md:h-24", scale: "scale-[1.9]" },
];

const BOOKING_URL = "https://bookings.kaisolhotels.com/105902";

type Room = {
  name: string;
  desc: string;
  tag: string;
  meta: string;
  img: string;
  amenities: string[];
  slug: string;
};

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

function RoomsCarousel({ rooms }: { rooms: Room[] }) {
  const locale = useLocale();
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [sliding, setSliding] = useState(false);
  const [slideDir, setSlideDir] = useState<1 | -1>(1);
  const trackRef = useRef<HTMLDivElement>(null);
  const slidingRef = useRef(sliding);
  const [translatePx, setTranslatePx] = useState(0);

  useEffect(() => {
    slidingRef.current = sliding;
  }, [sliding]);

  const advance = useCallback(
    (dir: 1 | -1) => {
      if (sliding || rooms.length < 2) return;
      const track = trackRef.current;
      if (!track) return;
      const firstCard = track.children[0] as HTMLElement;
      const gap = parseInt(getComputedStyle(track).gap || "16", 10);
      const px = (firstCard?.offsetWidth || 0) + gap;
      setSlideDir(dir);
      setTranslatePx(dir > 0 ? -px : px);
      setSliding(true);
      setTimeout(() => {
        setIdx((i) => (i + dir + rooms.length) % rooms.length);
        setSliding(false);
        setTranslatePx(0);
      }, 700);
    },
    [sliding, rooms.length],
  );

  useEffect(() => {
    if (paused || rooms.length < 2) return;
    const id = setInterval(() => advance(1), 4500);
    return () => clearInterval(id);
  }, [paused, rooms.length, advance]);

  const cards =
    slideDir > 0
      ? [
          rooms[idx % rooms.length],
          rooms[(idx + 1) % rooms.length],
          rooms[(idx + 2) % rooms.length],
          rooms[(idx + 3) % rooms.length],
        ]
      : [
          rooms[(idx - 1 + rooms.length) % rooms.length],
          rooms[idx % rooms.length],
          rooms[(idx + 1) % rooms.length],
          rooms[(idx + 2) % rooms.length],
        ];

  const widthClass = (pos: number, isSliding: boolean, dir: 1 | -1) => {
    const visible = "border-x-4 border-cream";
    const hidden = "border-x-0";
    if (dir > 0) {
      if (pos === 0)
        return isSliding
          ? `w-0 opacity-0 ${hidden}`
          : `w-[52%] opacity-100 ${visible}`;
      if (pos === 1)
        return isSliding
          ? `w-[52%] opacity-100 ${visible}`
          : `w-[28%] opacity-60 ${visible}`;
      if (pos === 2)
        return isSliding
          ? `w-[28%] opacity-60 ${visible}`
          : `w-[20%] opacity-30 ${visible}`;
      if (pos === 3)
        return isSliding
          ? `w-[20%] opacity-30 ${visible}`
          : `w-0 opacity-0 ${hidden}`;
    } else {
      if (pos === 0)
        return isSliding
          ? `w-[52%] opacity-100 ${visible}`
          : `w-0 opacity-0 ${hidden}`;
      if (pos === 1)
        return isSliding
          ? `w-[28%] opacity-60 ${visible}`
          : `w-[52%] opacity-100 ${visible}`;
      if (pos === 2)
        return isSliding
          ? `w-[20%] opacity-30 ${visible}`
          : `w-[28%] opacity-60 ${visible}`;
      if (pos === 3)
        return isSliding
          ? `w-0 opacity-0 ${hidden}`
          : `w-[20%] opacity-30 ${visible}`;
    }
    return `w-0 opacity-0 ${hidden}`;
  };

  const zClass = (pos: number) => {
    if (pos === 0) return "z-30";
    if (pos === 1) return "z-20";
    if (pos === 2) return "z-10";
    return "z-0";
  };

  const handleCardClick = (pos: number) => {
    if (pos === 0 || slidingRef.current) return;
    setPaused(true);
    advance(1);
  };

  return (
    <>
      {/* Mobile / tablet: 2-card carousel (mirrors desktop animation) */}
      <div className="md:hidden">
        <div
          className="relative w-full h-[360px] overflow-hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
        >
          <div
            ref={trackRef}
            className="flex h-full transition-transform duration-700 ease-out"
            style={{ transform: `translateX(${translatePx}px)` }}
          >
            {cards.slice(0, 3).map((r, i) => {
              const wc =
                i === 0
                  ? sliding
                    ? "w-0 opacity-0 border-x-0"
                    : "w-[62%] opacity-100 border-x-4 border-cream"
                  : i === 1
                  ? sliding
                    ? "w-[62%] opacity-100 border-x-4 border-cream"
                    : "w-[38%] opacity-45 border-x-4 border-cream"
                  : sliding
                  ? "w-[38%] opacity-45 border-x-4 border-cream"
                  : "w-0 opacity-0 border-x-0";
              const zc = i === 0 ? "z-20" : i === 1 ? "z-10" : "z-0";
              return (
                <div
                  key={r.slug}
                  className={`flex-shrink-0 h-full relative transition-all duration-700 ease-out ${wc} ${zc} ${i === 1 ? "cursor-pointer" : ""}`}
                  onClick={i === 1 ? () => handleCardClick(1) : undefined}
                >
                  <div className="relative h-full w-full bg-cream border border-gold rounded-none overflow-hidden group">
                    <Image
                      src={r.img}
                      alt={r.name}
                      fill
                      sizes="100vw"
                      className="object-cover rounded-none group-hover:scale-105 transition-transform duration-1000"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-brand/30 via-brand/30 to-transparent" />

                    <div
                      className={`absolute inset-x-0 bottom-0 p-4 sm:p-6 transition-all duration-700 ease-out ${
                        i === 0
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-4 pointer-events-none"
                      }`}
                    >
                      <h3 className="font-heading uppercase text-lg sm:text-2xl font-normal leading-tight text-cream mb-3">
                        {r.name}
                      </h3>
                      <a
                        href={`/${locale}/accommodation/${r.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        className="luxe-btn inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-hover text-cream text-xs uppercase tracking-[0.2em] px-5 py-2.5 rounded-none text-center"
                      >
                        Show Details
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Desktop: directional slide carousel with variable widths */}
      <div
        className="hidden md:block relative w-full h-[500px] lg:h-[620px] overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          ref={trackRef}
          className="flex h-full transition-transform duration-700 ease-out"
          style={{ transform: `translateX(${translatePx}px)` }}
        >
          {cards.map((r, i) => {
            const wc = widthClass(i, sliding, slideDir);
            const zc = zClass(i);
            return (
              <div
                key={`${r.img}-${i}`}
                className={`flex-shrink-0 h-full relative transition-all duration-700 ease-out ${wc} ${zc} ${i <= 2 ? "cursor-pointer" : ""}`}
                onClick={i <= 2 ? () => handleCardClick(i) : undefined}
              >
                <div className="relative h-full w-full bg-cream border border-gold rounded-none overflow-hidden group">
                  <Image
                    src={r.img}
                    alt={r.name}
                    fill
                    sizes="(max-width: 1024px) 33vw, 33vw"
                    className="object-cover rounded-none group-hover:scale-105 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-brand/30 via-brand/30 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 md:p-8">
                    <h3 className="font-heading uppercase text-lg sm:text-2xl md:text-3xl font-normal leading-tight text-cream mb-4">
                      {r.name}
                    </h3>
                    <a
                      href={`/${locale}/accommodation/${r.slug}`}
                      onClick={(e) => e.stopPropagation()}
                      className="luxe-btn inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-hover text-cream text-xs uppercase tracking-[0.2em] px-6 py-3 rounded-none text-center"
                    >
                      Show Details
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex items-center justify-center gap-4 mt-5 md:mt-6">
          <button
            type="button"
            aria-label="Previous"
            onClick={() => advance(-1)}
            className="w-10 h-10 md:w-11 md:h-11 shrink-0 flex items-center justify-center bg-cream border border-gold text-brand hover:bg-gold hover:border-gold hover:text-cream active:scale-95 transition-all duration-300 rounded-none cursor-pointer"
          >
            <svg
              className="w-4 h-4 rtl-flip"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={() => advance(1)}
            className="w-10 h-10 md:w-11 md:h-11 shrink-0 flex items-center justify-center bg-cream border border-gold text-brand hover:bg-gold hover:border-gold hover:text-cream active:scale-95 transition-all duration-300 rounded-none cursor-pointer"
          >
            <svg
              className="w-4 h-4 rtl-flip"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
}

function BookingSelect({
  value,
  onChange,
  options,
  suffix,
  singular,
  ariaLabel,
}: {
  value: number;
  onChange: (v: number) => void;
  options: number[];
  suffix: string;
  singular: string;
  ariaLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={ariaLabel}
        aria-expanded={open}
        className="w-full flex items-center justify-center gap-2 bg-transparent text-center text-sm uppercase tracking-[0.12em] text-brand outline-none cursor-pointer py-2.5"
      >
        <span>{value} {value === 1 ? singular : suffix}</span>
        <svg
          className={`w-3 h-3 shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M5 8l5 5 5-5H5z" />
        </svg>
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label={ariaLabel}
          className="absolute inset-x-0 bottom-full mb-2 z-50 bg-cream border border-gold shadow-xl py-1 max-h-52 overflow-auto"
        >
          {options.map((n) => (
            <li key={n}>
              <button
                type="button"
                role="option"
                aria-selected={n === value}
                onClick={() => {
                  onChange(n);
                  setOpen(false);
                }}
                className={`w-full text-center text-sm uppercase tracking-[0.12em] px-2 py-2 cursor-pointer transition-colors ${
                  n === value ? "bg-gold text-cream" : "text-brand hover:bg-gold/15"
                }`}
              >
                {n} {n === 1 ? singular : suffix}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function HomePage() {
  const t = useTranslations("Home.luxe");
  const diningT = useTranslations("Dining");
  const locale = useLocale();
  const venues = diningT.raw("venues") as Venue[];
  const restaurants = venues.slice(0, RESTAURANT_COUNT);
  const bars = venues.slice(RESTAURANT_COUNT);
  const heroRef = useRef<HTMLElement>(null);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [parallax, setParallax] = useState(0);
  const toISODate = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const tomorrowISO = (() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return toISODate(d);
  })();
  const initialCheckoutISO = (() => {
    const d = new Date(tomorrowISO);
    d.setDate(d.getDate() + 1);
    return toISODate(d);
  })();
  const [checkin, setCheckin] = useState(tomorrowISO);
  const [checkout, setCheckout] = useState(initialCheckoutISO);
  const [roomsCount, setRoomsCount] = useState(1);
  const [adults, setAdults] = useState(1);
  const [showCalendar, setShowCalendar] = useState(false);
  const [range, setRange] = useState<DateRange | undefined>(() => {
    const from = new Date(tomorrowISO);
    const to = new Date(initialCheckoutISO);
    return { from, to };
  });
  const calendarRef = useRef<HTMLDivElement>(null);

  const toMMDDYYYY = (iso: string) => {
    const parts = iso.split("-");
    return parts.length === 3 ? `${parts[1]}/${parts[2]}/${parts[0]}` : "";
  };
  const heroBookingUrl = `${BOOKING_URL}?Adults=${adults}&DateIn=${toMMDDYYYY(
    checkin || tomorrowISO,
  )}&DateOut=${toMMDDYYYY(checkout)}&domain=www.kaisolhotels.com&HotelID=105902&LanguageID=1&Length=1&Rooms=${roomsCount}`;

  const rooms = (t.raw("suites.rooms") as Room[]).map((r, i) => ({
    ...r,
    slug: ROOM_SLUGS[i],
  }));

  useEffect(() => {
    const id = setInterval(
      () => setTestimonialIdx((i) => (i + 1) % TESTIMONIAL_IMAGES.length),
      5000,
    );
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = heroRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.bottom < 0) return;
        setParallax(Math.min(1, Math.max(0, -rect.top / rect.height)));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!showCalendar) return;
    const onDown = (e: MouseEvent) => {
      if (calendarRef.current && !calendarRef.current.contains(e.target as Node)) {
        setShowCalendar(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [showCalendar]);

  return (
    <>
      <Header />
      <main className="w-full bg-cream overflow-x-clip">
        {/* ============ CINEMATIC HERO ============ */}
        <section
          ref={heroRef}
          className="relative w-full min-h-[calc(100vh-4rem)] md:min-h-[calc(100vh-5rem)] flex flex-col justify-between overflow-hidden bg-cream rounded-none hero-glow no-dot"
        >
          <div
            className="absolute inset-0 will-change-transform"
            style={{ transform: `translateY(${parallax * 120}px)` }}
          >
            <video
              className="absolute inset-0 h-full w-full object-cover anim-hero-bg"
              src="/REEL.mp4"
              poster={IMG.hero}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-label="KaiSol Romance Resort beachfront, Sahl Hasheesh"
            />
          </div>

          <div className="relative z-10 flex justify-center items-start pt-12 flex-1">
            <Image
              src="/kaisol_hero_logo.svg"
              alt="KaiSol Hotels & Resorts"
              width={800}
              height={227}
              className="h-36 md:h-56 w-auto object-contain brightness-0 invert"
            />
          </div>

          {/* Compact floating booking strip */}
          <div
            id="booking-console"
            className="anim-hero-rise relative z-20 mx-auto w-full max-w-[460px] px-4 pb-6 sm:px-6 md:pb-8"
            style={{ animationDelay: "450ms" }}
          >
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col items-stretch gap-[3px] bg-transparent"
            >
              {/* Check-in */}
              <div className="w-full min-w-0 bg-cream/85 border border-gold px-3 py-1.5 sm:px-4 relative">
                <button
                  type="button"
                  onClick={() => setShowCalendar((v) => !v)}
                  aria-expanded={showCalendar}
                  className="w-full min-w-0 bg-transparent text-sm uppercase tracking-[0.12em] text-brand text-center outline-none cursor-pointer py-2.5 inline-flex items-center justify-center gap-2"
                >
                  <span>Arrival & Departure</span>
                  <svg
                    className={`w-3 h-3 shrink-0 transition-transform duration-300 ${showCalendar ? "rotate-180" : ""}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <path d="M5 8l5 5 5-5H5z" />
                  </svg>
                </button>
                {showCalendar && (
                  <div
                    ref={calendarRef}
                    className="absolute inset-x-0 bottom-full z-50 mb-2 bg-cream border border-gold p-4 shadow-xl"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] uppercase tracking-[0.25em] text-gold font-semibold">
                        Select Dates
                      </span>
                      <button
                        type="button"
                        aria-label="Close calendar"
                        onClick={() => setShowCalendar(false)}
                        className="text-brand hover:text-gold transition-colors cursor-pointer"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                    <DayPicker
                      mode="range"
                      selected={range}
                      onSelect={(r) => {
                        setRange(r);
                        if (r?.from) setCheckin(toISODate(r.from));
                        if (r?.to) setCheckout(toISODate(r.to));
                      }}
                      numberOfMonths={1}
                      disabled={{ before: new Date() }}
                      classNames={{
                        root: "text-brand font-body",
                        months: "flex flex-col",
                        month: "space-y-2",
                        month_caption: "flex items-center justify-between px-2 py-1",
                        caption_label: "font-heading uppercase text-sm tracking-[0.2em] text-brand",
                        nav: "flex items-center gap-2",
                        button_previous:
                          "text-brand hover:text-gold transition-colors p-1",
                        button_next:
                          "text-brand hover:text-gold transition-colors p-1",
                        month_grid: "w-full border-collapse",
                        weekdays: "flex",
                        weekday:
                          "text-gold text-[10px] uppercase tracking-[0.2em] flex-1 text-center font-semibold",
                        week: "flex w-full mt-1",
                        day: "flex-1 h-8 text-center text-sm p-0 relative",
                        day_button: "w-full h-8 text-brand hover:bg-gold/20 transition-colors font-normal",
                        selected: "bg-gold text-cream",
                        range_start: "bg-gold text-cream",
                        range_end: "bg-gold text-cream",
                        range_middle: "bg-gold/20 text-brand",
                        today: "border border-gold",
                        disabled: "opacity-30 cursor-not-allowed",
                        outside: "opacity-0",
                      }}
                    />
                  </div>
                )}
              </div>

              {/* Rooms + Adults */}
              <div className="w-full flex gap-0 bg-cream/85 border border-gold">
                <div className="flex-1 min-w-0 bg-transparent px-3 py-2 sm:px-4">
                  <BookingSelect
                    value={roomsCount}
                    onChange={setRoomsCount}
                    options={[1, 2, 3, 4, 5, 6]}
                    suffix="Rooms"
                    singular="Room"
                    ariaLabel={t("booking.nightsLabel")}
                  />
                </div>
                <div className="flex-1 min-w-0 bg-transparent border-s border-gold px-3 py-2 sm:px-4">
                  <BookingSelect
                    value={adults}
                    onChange={setAdults}
                    options={[1, 2, 3, 4, 5, 6]}
                    suffix="Adults"
                    singular="Adult"
                    ariaLabel={t("booking.adultsLabel")}
                  />
                </div>
              </div>

              {/* Booking action */}
              <div className="w-full min-w-0 bg-gold border border-gold h-full">
                <a
                  href={heroBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="luxe-btn luxe-shimmer group flex min-h-full w-full items-center justify-center gap-2 bg-gold px-5 py-3.5 font-body font-extralight text-sm uppercase tracking-[0.16em] text-cream transition-colors duration-300 hover:bg-gold-hover md:min-w-[145px]"
                >
                  <span>{t("booking.cta")}</span>
                </a>
              </div>
            </form>
          </div>
        </section>

        {/* ============ ESSENCE / INTRO ============ */}
        <section className="relative w-full overflow-hidden bg-gold/15 py-16 sm:py-20 md:py-24">
          <div className="mx-auto max-w-[1300px] px-5 sm:px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-14 items-center">
              <Reveal variant="left" className="lg:col-span-5">
                <div>
                  <h2 className="font-maginia text-3xl font-normal uppercase leading-[1.12] text-brand sm:text-4xl md:text-5xl">
                    {t("essence.heading")}
                  </h2>
                  <p className="mt-5 md:mt-7 text-sm leading-7 text-brand sm:text-base sm:leading-8 font-light">
                    {t("essence.p1")}
                  </p>
                </div>
              </Reveal>

              <Reveal variant="right" className="lg:col-span-7" y={40}>
                <div className="relative w-full aspect-[4/3] bg-cream rounded-none overflow-hidden">
                  {TESTIMONIAL_IMAGES.map((src, i) => {
                    const isActive = i === testimonialIdx % TESTIMONIAL_IMAGES.length;
                    return (
                      <div
                        key={src}
                        aria-hidden={!isActive}
                        className="absolute inset-0 transition-opacity duration-1000 ease-in-out motion-reduce:transition-none"
                        style={{ opacity: isActive ? 1 : 0 }}
                      >
                        <Image
                          src={src}
                          alt="KaiSol Romance Resort testimonial"
                          fill
                          sizes="(max-width: 1024px) 100vw, 58vw"
                          className="object-cover rounded-none"
                        />
                      </div>
                    );
                  })}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ============ ACCOMMODATIONS SLIDER ============ */}
        <section className="w-full py-16 sm:py-24 md:py-28 lg:py-36 bg-cream rounded-none overflow-hidden">
          <div className="max-w-[1300px] mx-auto px-5 sm:px-6 md:px-12">
            <Reveal variant="left">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-14 gap-5 md:gap-6">
                <div className="max-w-xl">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-[11px] md:text-xs uppercase tracking-[0.25em] md:tracking-[0.3em] text-gold font-semibold">
                      {t("suites.overline")}
                    </span>
                  </div>
                  <h2 className="font-maginia uppercase text-3xl sm:text-4xl md:text-5xl font-normal text-brand leading-tight">
                    {t("suites.heading")}
                  </h2>
                </div>
              </div>
            </Reveal>
            <Reveal variant="up" delay={200}>
              <RoomsCarousel rooms={rooms} />
            </Reveal>
          </div>
        </section>

        {/* ============ DINING ============ */}
        <section className="w-full py-12 sm:py-16 md:py-20 lg:py-24 bg-gold/15 rounded-none overflow-hidden">
          <div className="max-w-[1300px] mx-auto px-5 sm:px-6 md:px-12">
            {/* Section header */}
            <Reveal variant="right">
              <div className="max-w-2xl mb-8 md:mb-10">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[11px] md:text-xs uppercase tracking-[0.25em] md:tracking-[0.3em] text-gold font-semibold">
                    {diningT("hero.eyebrow")}
                  </span>
                </div>
                <h2 className="font-maginia uppercase text-3xl sm:text-4xl md:text-5xl font-normal text-brand leading-tight">
                  {diningT("hero.titleA")}{" "}
                  <span className="font-maginia font-normal text-brand">
                    {diningT("hero.titleB")}
                  </span>
                </h2>
                <p className="text-[15px] sm:text-base md:text-lg text-brand font-light mt-4">
                  {diningT("hero.subtitle")}
                </p>
              </div>
            </Reveal>

            {/* Restaurants */}
            <Reveal variant="right">
              <h2 className="font-maginia font-normal text-2xl md:text-3xl text-gold mb-5 md:mb-6 text-center">
                {diningT("restaurants.overline")}
              </h2>
            </Reveal>
            <VenueSlider venues={restaurants} startIndex={0} borderless />

            {/* Bars */}
            <Reveal variant="right" className="mt-12 md:mt-16">
              <h2 className="font-maginia font-normal text-2xl md:text-3xl text-gold mb-5 md:mb-6 text-center">
                {diningT("bars.overline")}
              </h2>
            </Reveal>
            <VenueSlider venues={bars} startIndex={RESTAURANT_COUNT} borderless />

          </div>
        </section>

        {/* ============ HONEYMOON HAVEN ============ */}
        <section className="w-full pt-10 pb-16 sm:pt-14 sm:pb-24 md:pt-16 md:pb-28 lg:pt-20 lg:pb-36 bg-cream rounded-none overflow-hidden">
          <div className="max-w-[1300px] mx-auto px-5 sm:px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-6 relative order-2 lg:order-1">
                <Reveal variant="left" delay={150} y={40}>
                  <ParallaxImage
                    src={IMG.honeymoon}
                    alt="KaiSol honeymoon experience"
                    strength={36}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="luxe-img-zoom relative w-full aspect-[4/5] max-h-[560px] lg:max-h-none bg-cream rounded-none"
                  />
                </Reveal>
              </div>
              <div className="lg:col-span-6 lg:ps-6 space-y-5 md:space-y-6 order-1 lg:order-2">
                <Reveal variant="down">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] md:text-xs uppercase tracking-[0.25em] md:tracking-[0.3em] text-gold font-semibold">
                        {t("honeymoon.overline")}
                      </span>
                    </div>
                    <h2 className="font-maginia uppercase text-[22px] sm:text-3xl md:text-4xl xl:text-5xl font-normal text-brand leading-tight whitespace-pre">
                      {t("honeymoon.heading")}
                    </h2>
                  </div>
                </Reveal>
                <Reveal variant="right" delay={250}>
                  <p className="text-[15px] sm:text-base md:text-lg text-brand font-light leading-relaxed">
                    {t("honeymoon.sub")}
                  </p>
                </Reveal>
                <Reveal variant="fade" delay={400}>
                  <div className="pt-8 md:pt-12 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                    <a
                      href={`/${locale}/offers`}
                      className="luxe-btn bg-brand hover:bg-gold text-cream text-xs uppercase tracking-[0.2em] px-9 py-4 transition-colors text-center border border-brand hover:border-gold rounded-none"
                    >
                      {t("honeymoon.cta1")}
                    </a>
                    <a
                      href={BOOKING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs uppercase tracking-[0.2em] text-brand hover:text-gold transition-colors text-center py-2 border-b border-brand hover:border-gold rounded-none w-fit mx-auto sm:mx-0"
                    >
                      {t("honeymoon.cta2")}
                    </a>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* ============ WORLD LUXURY HOTEL AWARDS ============ */}
        <section className="w-full py-14 sm:py-18 md:py-24 bg-gold/15 rounded-none overflow-hidden">
          <div className="max-w-[1300px] mx-auto px-5 sm:px-6 md:px-12">
            <Reveal variant="down">
              <h2 className="text-center font-heading uppercase text-2xl sm:text-3xl md:text-4xl font-light text-brand leading-tight mb-8 md:mb-12">
                {t("reviews.a1")}
              </h2>
            </Reveal>
            <div className="relative w-full overflow-hidden">
              <div className="awards-marquee-track flex w-max items-center">
                {[0, 1].map((group) => (
                  <div
                    key={group}
                    aria-hidden={group === 1 || undefined}
                    className="flex items-center gap-10 md:gap-16 pe-10 md:pe-16"
                  >
                    {CLIENT_LOGOS.map((logo) => (
                      <div
                        key={`${group}-${logo.src}`}
                        className={`relative shrink-0 overflow-hidden ${logo.box}`}
                      >
                        <Image
                          src={logo.src}
                          alt="KaiSol Romance Resort award"
                          fill
                          sizes="(max-width: 768px) 160px, 220px"
                          className={`object-contain ${logo.scale ?? ""} ${logo.dark ? "[filter:invert(1)_hue-rotate(180deg)]" : ""}`}
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <Partners />
      </main>
      <Footer />
    </>
  );
}
