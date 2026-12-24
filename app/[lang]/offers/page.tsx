"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Partners from "../components/Partners";
import Reveal from "../components/Reveal";

const BOOKING_URL = "https://bookings.kaisolhotels.com/105902";

const HONEYMOON_BENEFITS = [
  "Free Upgrade to Deluxe Pool View (subject to hotel availability)",
  "VIP check-in upon arrival",
  "Early check-in (according to hotel availability and with previous reservation)",
  "Late check-out free of charge (according to hotel availability and with previous reservation)",
  "Special room decoration",
  "Amenities in the room, once per stay (fruit basket – honeymoon cake – oriental pastry)",
  "Romantic dinner on the beach (according to hotel availability and with previous reservation)",
  "Unlimited Dinner in à la carte restaurant (according to hotel availability and with previous reservation)",
  "Free transportation from Hurghada airport (according to hotel availability and with previous reservation)",
  "Daily entertainment show",
  "Gym free of charge",
  "Free Wi-Fi",
  "Free billiards",
];

const TERMS_COL_1 = [
  "Marriage certificate required, issued within the last 6 months.",
  "Based on all inclusive Rate for mountain view room.",
  "Minimum stay 3 nights.",
  "Check-in: 02:00 pm.",
  "Check-out: 12:00 pm.",
  "Special requests are subject to hotel availability.",
];

const TERMS_COL_2 = [
  "In case of cancellation or no-show after payment is finalized, one night will be charged.",
  "Minimum age at the hotel 16 years old.",
  "No check-in will take place for any child.",
  "Room service is not included in meal plans.",
  "Missing meals are not refundable or chargeable.",
  "The above rates are valid for Egyptians only.",
];

const DISCOVER_ITEMS = [
  {
    img: "/site-images/wellness-page-2.png",
    title: "SPA & GYM",
    desc: "Nothing defines rejuvenation like a relaxing day at the spa — Eastern and Western treatments, sauna and massages — plus a fully equipped gym.",
    href: "wellness",
  },
  {
    img: "/dining/pavilon.png",
    title: "DINING",
    desc: "From cuisines of the Far East to the Far West — savor every bite in the most refined and tasteful restaurants led by skilled chefs.",
    href: "dining",
  },
  {
    img: "/room1/image.png",
    title: "ROOMS & SUITES",
    desc: "From Deluxe Rooms to Jacuzzi Suites — upscaled accommodation with on-the-spot services and luxurious amenities.",
    href: "accommodation",
  },
];

const PERKS_IMAGES = ["/offers-new/perks-1.jpg", "/offers-new/perks-2.png"];

export default function OffersPage() {
  const t = useTranslations("Offers");
  const locale = useLocale();
  const [perksIdx, setPerksIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setPerksIdx((i) => (i + 1) % PERKS_IMAGES.length),
      5000
    );
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <Header />
      <main className="w-full bg-cream overflow-x-clip">
        {/* ============ HERO ============ */}
        <section className="relative w-full min-h-[62vh] md:min-h-[68vh] flex flex-col justify-end overflow-hidden bg-cream rounded-none hero-glow">
          <div className="absolute inset-0">
            <Image
              src="/offers-new/hero.jpg"
              alt="Private jacuzzi overlooking the KaiSol resort"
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
              <span className="font-heading font-light block">{t("hero.titleA")}</span>
              <span className="font-maginia block">{t("hero.titleB")}</span>
            </h1>
          </div>
        </section>

        {/* ============ HONEYMOON HAVEN ============ */}
        <section className="w-full py-16 sm:py-20 md:py-28 bg-cream rounded-none overflow-hidden">
          <div className="max-w-[1300px] mx-auto px-5 sm:px-6 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-stretch">
              <div className="md:col-span-6 grid grid-cols-2 gap-4 h-full min-h-[420px] md:min-h-[540px]">
                <div className="relative aspect-[2/3] md:aspect-auto md:h-full overflow-hidden bg-cream">
                  <Image
                    src="/offers-new/honeymoon-left.png"
                    alt="Couple holding hands on the beach at sunset"
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[2/3] md:aspect-auto md:h-full overflow-hidden bg-cream">
                  <Image
                    src="/offers-new/honeymoon-right.png"
                    alt="Bride in white sunhat overlooking turquoise Red Sea waters"
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="md:col-span-6 flex flex-col items-start justify-center gap-5 md:pl-8 h-full">
                <div className="flex flex-col items-start gap-5">
                  <span className="text-[11px] md:text-xs uppercase tracking-[0.25em] md:tracking-[0.3em] text-gold font-semibold">
                    Honeymoon Haven
                  </span>
                  <h2 className="font-maginia font-normal uppercase text-3xl sm:text-4xl md:text-[40px] text-brand leading-tight">
                    Your Dream Honeymoon
                    <br />
                    Is Now A Reality
                  </h2>
                  <p className="text-[15px] sm:text-base md:text-lg text-brand font-light leading-relaxed">
                    Experience your dream honeymoon haven, from exotic views to romantic candlelight dinners, and create memories that you will cherish for a lifetime while enjoying a world of unmatched luxury, serenity and exclusivity.
                  </p>
                </div>
                <div className="pt-2">
                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="luxe-btn bg-gold hover:bg-gold-hover text-cream text-xs uppercase tracking-[0.2em] px-9 py-4 transition-colors text-center border border-gold hover:border-cream rounded-none inline-flex items-center justify-center"
                  >
                    Check Availability
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ HONEYMOON SPECIAL BENEFITS ============ */}
        <section className="w-full py-16 sm:py-20 md:py-24 bg-gold/15 rounded-none overflow-hidden">
          <div className="max-w-[1300px] mx-auto px-5 sm:px-6 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-stretch">
              <div className="md:col-span-7 flex flex-col gap-5">
                <span className="ms-1 text-[11px] md:text-xs uppercase tracking-[0.25em] md:tracking-[0.3em] text-gold font-semibold">
                  Honeymoon Special Benefits
                </span>
                <h2 className="font-maginia font-normal uppercase text-3xl sm:text-4xl md:text-5xl text-brand leading-tight">
                  Exclusive Perks
                  <br />
                  For Your Stay
                </h2>
                <ul className="flex flex-col gap-2 list-disc pl-5 text-brand">
                  {HONEYMOON_BENEFITS.map((b) => (
                    <li key={b}>
                      <span className="font-body font-extralight text-sm md:text-[15px] leading-relaxed">
                        {b}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-5">
                <div className="relative aspect-square md:aspect-auto md:h-full overflow-hidden bg-cream">
                  {PERKS_IMAGES.map((src, i) => (
                    <div
                      key={src}
                      className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
                      style={{ opacity: i === perksIdx ? 1 : 0 }}
                      aria-hidden={i !== perksIdx}
                    >
                      <Image
                        src={src}
                        alt="Exclusive perks for your stay"
                        fill
                        sizes="(max-width: 768px) 100vw, 42vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ DISCOUNT PHOTO CARDS ============ */}
        <section className="w-full py-16 sm:py-20 md:py-24 bg-cream rounded-none overflow-hidden">
          <div className="max-w-[1300px] mx-auto px-5 sm:px-6 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {[
                { img: "/offers-new/spa.jpg", label: "15% DISCOUNT IN SPA" },
                { img: "/offers-new/salon.png", label: "15% DISCOUNT IN BEAUTY SALON" },
                { img: "/offers-new/laundry.png", label: "25% DISCOUNT ON THE LAUNDRY SERVICE" },
              ].map((card) => (
                <a
                  key={card.label}
                  href="#"
                  className="group relative block aspect-[3/4] overflow-hidden bg-cream"
                >
                  <Image
                    src={card.img}
                    alt={card.label}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-brand/80 via-brand/30 to-transparent flex items-end justify-center p-4">
                    <span className="text-[11px] md:text-xs uppercase tracking-[0.2em] text-cream text-center">
                      {card.label}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ============ TERMS & CONDITIONS ============ */}
        <section className="w-full py-16 sm:py-20 md:py-24 bg-gold/15 rounded-none overflow-hidden">
          <div className="max-w-[1300px] mx-auto px-5 sm:px-6 md:px-12">
            <div className="flex flex-col gap-5">
              <h2 className="text-[11px] md:text-xs uppercase tracking-[0.25em] md:tracking-[0.3em] text-gold font-semibold">
                Terms &amp; Conditions
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-brand">
                <ul className="flex flex-col gap-2 list-disc pl-5">
                  {TERMS_COL_1.map((term) => (
                    <li key={term}>
                      <span className="text-sm md:text-[15px] font-light leading-relaxed">
                        {term}
                      </span>
                    </li>
                  ))}
                </ul>
                <ul className="flex flex-col gap-2 list-disc pl-5">
                  {TERMS_COL_2.map((term) => (
                    <li key={term}>
                      <span className="text-sm md:text-[15px] font-light leading-relaxed">
                        {term}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ============ DISCOVER THE KAISOL EXPERIENCE ============ */}
        <section className="w-full py-16 sm:py-20 md:py-28 bg-cream rounded-none overflow-hidden">
          <div className="max-w-[1300px] mx-auto px-5 sm:px-6 md:px-12 flex flex-col gap-8 md:gap-10">
            <div className="flex flex-col gap-3 max-w-xl">
              <h2 className="font-heading uppercase text-3xl sm:text-4xl md:text-5xl font-light text-brand leading-tight">
                Discover the KaiSol Experience
              </h2>
              <p className="text-sm sm:text-base text-brand font-light leading-relaxed">
                From soothing spa days to world-cuisine dinners and upgraded stays, every moment at KaiSol is designed to bring out the best of your visit.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {DISCOVER_ITEMS.map((card) => (
                <article
                  key={card.title}
                  className="flex flex-col h-full bg-transparent"
                >
                  <div className="relative w-full aspect-[4/3] overflow-hidden bg-cream">
                    <Image
                      src={card.img}
                      alt={card.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col flex-1 justify-between border border-t-0 border-gold p-5 gap-4">
                      <div className="flex flex-col gap-2">
                      <h3 className="font-heading text-lg md:text-xl text-brand uppercase">
                          {card.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-brand font-light leading-relaxed">
                          {card.desc}
                        </p>
                    </div>
                    <a
                      href={`/${locale}/${card.href}`}
                      className="inline-flex items-center gap-2 text-brand hover:text-gold transition-colors"
                    >
                      <span className="text-[11px] uppercase tracking-[0.2em] leading-none">
                        Explore
                      </span>
                      <svg
                        aria-hidden="true"
                        className="w-4 h-4 rtl-flip"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.5}
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                      </svg>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Partners />
      </main>
      <Footer />
    </>
  );
}