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

function RestaurantPeekingSlider({ venues }: { venues: Venue[] }) {
  const locale = useLocale();
  const [current, setCurrent] = useState(0);
  const len = venues.length;
  const leftIdx = (current - 1 + len) % len;
  const rightIdx = (current + 1) % len;
  const go = (d: number) => setCurrent((c) => (c + d + len) % len);
  const img = (i: number) => venueGallery(i)[0];

  return (
    <div className="relative w-full overflow-hidden max-w-[1600px] mx-auto">
      <div className="w-full md:w-[130%] md:-ml-[15%] grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
        {/* Left peeking slide */}
        <a
          href={`/${locale}/dining/${VENUE_SLUGS[leftIdx]}`}
          className="hidden md:block md:col-span-3 relative h-[320px] lg:h-[420px] overflow-hidden bg-cream"
        >
          <Image src={img(leftIdx)} alt={venues[leftIdx].name} fill sizes="25vw" className="object-cover transition-all duration-700 ease-out" />
          <div className="absolute inset-0 bg-brand/50 transition-opacity duration-700" />
        </a>

        {/* Center active slide */}
        <a
          href={`/${locale}/dining/${VENUE_SLUGS[current]}`}
          className="md:col-span-6 relative h-[320px] lg:h-[420px] overflow-hidden bg-cream"
        >
          <div
            className="flex h-full transition-transform duration-700 ease-out"
            style={{
              width: `${len * 100}%`,
              transform: `translateX(-${current * (100 / len)}%)`,
            }}
          >
            {venues.map((v, i) => (
              <div
                key={VENUE_SLUGS[i]}
                className="relative h-full shrink-0"
                style={{ width: `${100 / len}%` }}
              >
                <Image src={img(i)} alt={v.name} fill sizes="50vw" className="object-cover transition-all duration-700 ease-out" />
              </div>
            ))}
          </div>
        </a>

        {/* Right peeking slide */}
        <a
          href={`/${locale}/dining/${VENUE_SLUGS[rightIdx]}`}
          className="hidden md:block md:col-span-3 relative h-[320px] lg:h-[420px] overflow-hidden bg-cream"
        >
          <Image src={img(rightIdx)} alt={venues[rightIdx].name} fill sizes="25vw" className="object-cover transition-all duration-700 ease-out" />
          <div className="absolute inset-0 bg-brand/60 flex items-center justify-start pl-8 transition-opacity duration-700">
            <span className="font-heading text-4xl text-cream italic">{venues[rightIdx].name}</span>
          </div>
        </a>
      </div>

      <button
        type="button"
        aria-label="Previous restaurant"
        onClick={() => go(-1)}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center text-cream bg-brand/40 hover:bg-brand/65 rounded-full transition-colors cursor-pointer"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
      </button>
      <button
        type="button"
        aria-label="Next restaurant"
        onClick={() => go(1)}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center text-cream bg-brand/40 hover:bg-brand/65 rounded-full transition-colors cursor-pointer"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
      </button>
    </div>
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
        <section className="relative w-full min-h-[340px] md:min-h-[400px] flex items-center justify-center overflow-hidden bg-cream rounded-none hero-glow no-dot">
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
          <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 md:px-12 w-full text-center py-16 md:py-24">
            <h1
              className="anim-hero-rise text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-normal text-cream leading-[1.02]"
              style={{ animationDelay: "200ms" }}
            >
              <span className="font-heading font-light">Dine at</span>{" "}
              <span className="font-maginia">KaiSol</span>
            </h1>
            <p
              className="anim-hero-rise mt-6 md:mt-8 mb-5 text-base sm:text-lg md:text-xl text-white font-light max-w-3xl mx-auto"
              style={{ animationDelay: "350ms" }}
            >
              {t("hero.pageSubtitle")}
            </p>
          </div>
        </section>

        {/* ============ RESTAURANTS ============ */}
        <section className="w-full py-16 sm:py-20 md:py-24 lg:py-28 bg-cream rounded-none overflow-hidden">
          <div className="max-w-3xl mx-auto px-5 sm:px-6 md:px-12 text-center mb-8 md:mb-10">
            <Reveal variant="left">
              <h2 className="font-maginia text-2xl md:text-3xl text-gold font-light mb-5 md:mb-6">
                {t("restaurants.overline")}
              </h2>
            </Reveal>
            <p className="text-sm sm:text-base md:text-lg text-brand font-light leading-relaxed max-w-2xl mx-auto mb-6">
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
            <p className="text-sm sm:text-base md:text-lg text-brand font-light leading-relaxed max-w-3xl mx-auto mb-6">
              Discover signature cocktails and premium classic drinks at our beachfront and indoor bars, where every sip invites you to enjoy flavorful infusions and creative twists in distinct, vibrant atmospheres throughout your stay.
            </p>
            <VenueSlider venues={bars} startIndex={RESTAURANT_COUNT} />
          </div>
        </section>

        <Partners />
      </main>
      <Footer />
    </>
  );
}
