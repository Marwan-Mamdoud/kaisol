"use client";

import Image from "next/image";
import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Partners from "../components/Partners";
import Reveal from "../components/Reveal";
import { RESTAURANT_COUNT, VENUE_SLUGS, venueGallery } from "./diningSlugs";
import { VenueSlider } from "../components/VenueSlider";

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

const RESTAURANT_IMAGE_WIDTH = 700;
const RESTAURANT_IMAGE_GAP = 10;
const RESTAURANT_STEP = RESTAURANT_IMAGE_WIDTH + RESTAURANT_IMAGE_GAP;
const RESTAURANT_CENTERING = RESTAURANT_IMAGE_WIDTH / 2 + RESTAURANT_IMAGE_GAP;
const RESTAURANT_VIEWPORT_WIDTH = 2 * RESTAURANT_IMAGE_WIDTH + 2 * RESTAURANT_IMAGE_GAP;

function RestaurantSingleSlider({ venues }: { venues: Venue[] }) {
  const locale = useLocale();
  const len = venues.length;
  const [position, setPosition] = useState(len);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const isRTL = locale === "ar";

  const img = (i: number) => venueGallery(i)[0];

  const go = (d: number) =>
    setPosition((p) => p + (isRTL ? -d : d));

  const resetPosition = (nextPosition: number) => {
    setTransitionEnabled(false);
    setPosition(nextPosition);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setTransitionEnabled(true));
    });
  };

  const clonedVenues = Array.from({ length: 3 }, (_, copy) =>
    venues.map((venue, originalIndex) => ({
      venue,
      originalIndex,
      key: `${copy}-${VENUE_SLUGS[originalIndex] ?? originalIndex}`,
    }))
  ).flat();

  const clonedLen = clonedVenues.length;
  const trackStep = clonedLen > 0 ? 100 / clonedLen : 0;
  const transform = `translate3d(${-position * trackStep}%, 0, 0)`;

  return (
    <div className="relative h-[320px] w-full overflow-hidden rounded-none bg-cream">
      <div
        className={`absolute inset-y-0 left-0 flex h-full will-change-transform ${
          transitionEnabled
            ? "transition-[transform] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            : "transition-none"
        }`}
        style={{
          width: `${clonedLen * 100}%`,
          direction: "ltr",
          transform,
        }}
        onTransitionEnd={(event) => {
          if (event.target !== event.currentTarget) return;
          if (event.propertyName !== "transform") return;

          if (position <= len - 1) {
            resetPosition(position + len);
          } else if (position >= len * 2 - 1) {
            resetPosition(position - len);
          }
        }}
      >
        {clonedVenues.map(({ venue, originalIndex, key }) => (
          <a
            key={key}
            href={`/${locale}/dining/${VENUE_SLUGS[originalIndex]}`}
            className="relative block h-full shrink-0 overflow-hidden bg-cream"
            style={{ width: `${trackStep}%` }}
          >
            <Image
              src={img(originalIndex)}
              alt={venue.name}
              fill
              sizes="100vw"
              className="object-cover"
            />
          </a>
        ))}
      </div>

      <button
        type="button"
        aria-label="Previous restaurant"
        onClick={() => go(-1)}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center text-cream bg-brand/40 hover:bg-brand/65 rounded-full transition-colors cursor-pointer"
      >
        <svg className="w-5 h-5 rtl-flip" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
      </button>
      <button
        type="button"
        aria-label="Next restaurant"
        onClick={() => go(1)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center text-cream bg-brand/40 hover:bg-brand/65 rounded-full transition-colors cursor-pointer"
      >
        <svg className="w-5 h-5 rtl-flip" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
      </button>
    </div>
  );
}

function RestaurantPeekingSliderDesktop({ venues }: { venues: Venue[] }) {
  const locale = useLocale();
  const len = venues.length;
  const [position, setPosition] = useState(len);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const isRTL = locale === "ar";

  const img = (i: number) => venueGallery(i)[0];

  const go = (d: number) =>
    setPosition((p) => p + (isRTL ? -d : d));

  const resetPosition = (nextPosition: number) => {
    setTransitionEnabled(false);
    setPosition(nextPosition);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setTransitionEnabled(true));
    });
  };

  const transform = `translate3d(${
    RESTAURANT_CENTERING - position * RESTAURANT_STEP
  }px, 0, 0)`;

  const clonedVenues = Array.from({ length: 3 }, (_, copy) =>
    venues.map((venue, originalIndex) => ({
      venue,
      originalIndex,
      key: `${copy}-${VENUE_SLUGS[originalIndex] ?? originalIndex}`,
    }))
  ).flat();

  return (
    <div
      className="relative mx-auto h-[320px] lg:h-[420px] w-full overflow-hidden rounded-none bg-cream"
      style={{ maxWidth: `${RESTAURANT_VIEWPORT_WIDTH}px` }}
    >
      <div
        className={`absolute inset-y-0 left-0 flex h-full w-max will-change-transform ${
          transitionEnabled
            ? "transition-[transform] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            : "transition-none"
        }`}
        style={{
          gap: `${RESTAURANT_IMAGE_GAP}px`,
          direction: "ltr",
          transform,
        }}
        onTransitionEnd={(event) => {
          if (event.target !== event.currentTarget) return;
          if (event.propertyName !== "transform") return;

          if (position <= len - 1) {
            resetPosition(position + len);
          } else if (position >= len * 2 - 1) {
            resetPosition(position - len);
          }
        }}
      >
        {clonedVenues.map(({ venue, originalIndex, key }, clonedIndex) => {
          const isSideImage =
            clonedIndex === position - 1 || clonedIndex === position + 1;

          return (
            <a
              key={key}
              href={`/${locale}/dining/${VENUE_SLUGS[originalIndex]}`}
              className="relative block h-full shrink-0 overflow-hidden bg-cream"
              style={{ width: `${RESTAURANT_IMAGE_WIDTH}px` }}
            >
              <Image
                src={img(originalIndex)}
                alt={venue.name}
                fill
                sizes={`${RESTAURANT_IMAGE_WIDTH}px`}
                className={`object-cover ${isSideImage ? "opacity-50" : ""}`}
              />
            </a>
          );
        })}
      </div>

      <button
        type="button"
        aria-label="Previous restaurant"
        onClick={() => go(-1)}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center text-cream bg-brand/40 hover:bg-brand/65 rounded-full transition-colors cursor-pointer"
      >
        <svg className="w-5 h-5 rtl-flip" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
      </button>
      <button
        type="button"
        aria-label="Next restaurant"
        onClick={() => go(1)}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center text-cream bg-brand/40 hover:bg-brand/65 rounded-full transition-colors cursor-pointer"
      >
        <svg className="w-5 h-5 rtl-flip" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
      </button>
    </div>
  );
}

function RestaurantPeekingSlider({ venues }: { venues: Venue[] }) {
  return (
    <>
      <div className="lg:hidden">
        <RestaurantSingleSlider venues={venues} />
      </div>
      <div className="hidden lg:block">
        <RestaurantPeekingSliderDesktop venues={venues} />
      </div>
    </>
  );
}

export default function DiningPage() {
  const t = useTranslations("Dining");
  const venues = t.raw("venues") as Venue[];
  const restaurants = venues.slice(0, RESTAURANT_COUNT);
  const bars = venues.slice(RESTAURANT_COUNT);

  return (
    <>
      <Header />
      <main className="w-full bg-cream overflow-x-clip">
        {/* ============ HERO ============ */}
        <section className="relative w-full min-h-[62vh] md:min-h-[68vh] flex flex-col justify-end overflow-hidden bg-cream rounded-none hero-glow no-dot">
          <div className="absolute inset-0">
            <Image
              src="/dining/Shrimpt-img.jpg"
              alt="KaiSol shrimp plate"
              fill
              priority
              sizes="100vw"
              className="object-cover anim-hero-bg"
            />
          </div>
          <div className="relative z-10 hero-copy max-w-[1300px] mx-auto px-5 sm:px-6 md:px-12 w-full text-center pb-12 md:pb-16 pt-32">
            <h1
              className="anim-hero-rise uppercase text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-normal text-cream leading-[1.02]"
              style={{ animationDelay: "200ms" }}
            >
              <span className="font-heading font-light">Dine at</span>{" "}
              <span className="font-maginia">KaiSol</span>
            </h1>
            <p
              className="anim-hero-rise text-sm sm:text-base md:text-lg text-cream max-w-2xl mx-auto font-light mt-5 leading-relaxed"
              style={{ animationDelay: "350ms" }}
            >
              {t("hero.pageSubtitle")}
            </p>
          </div>
        </section>

        {/* ============ RESTAURANTS ============ */}
        <section className="w-full py-16 sm:py-20 md:py-24 lg:py-28 bg-cream rounded-none overflow-hidden">
          <div className="max-w-4xl mx-auto px-5 sm:px-6 md:px-12 text-center mb-8 md:mb-10">
            <Reveal variant="left">
              <h2 className="font-maginia text-2xl md:text-3xl text-gold font-light mb-5 md:mb-6">
                {t("restaurants.overline")}
              </h2>
            </Reveal>
            <p className="text-sm sm:text-base md:text-lg text-brand font-light leading-relaxed max-w-4xl mx-auto mb-12 md:mb-16">
              Savor moments of connection in refined restaurants led by experienced chefs upholding authentic culinary techniques and cultural heritage. Each restaurant brings meticulously crafted dishes prepared with high-quality ingredients and rich flavors.
            </p>
          </div>

          <RestaurantPeekingSlider venues={restaurants} />

          <div className="max-w-xl mx-auto px-5 sm:px-6 md:px-12 text-center mt-6">
            <p className="text-sm sm:text-base text-brand font-light leading-relaxed">
              Our restaurants accommodate romantic dinners and large group gatherings. Dietary adjustments available upon request.
            </p>
          </div>
        </section>

        {/* ============ BARS ============ */}
        <section className="w-full py-16 sm:py-20 md:py-24 lg:py-28 bg-gold/15 rounded-none overflow-hidden">
          <div className="max-w-[1300px] mx-auto px-5 sm:px-6 md:px-12 text-center">
            <Reveal variant="right">
              <h2 className="font-maginia text-2xl md:text-3xl text-gold font-light mb-5 md:mb-6">
                Bar Experiences
              </h2>
            </Reveal>
            <p className="text-sm sm:text-base md:text-lg text-brand font-light leading-relaxed max-w-3xl mx-auto mb-12 md:mb-16">
              Discover signature cocktails and premium classic drinks at our beachfront and indoor bars, where every sip invites you to enjoy flavorful infusions and creative twists in distinct, vibrant atmospheres throughout your stay.
            </p>
            <VenueSlider venues={bars} startIndex={RESTAURANT_COUNT} borderless />
          </div>
        </section>

        <Partners />
      </main>
      <Footer />
    </>
  );
}
