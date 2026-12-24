"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Partners from "../components/Partners";
import Reveal from "../components/Reveal";

type Category = {
  title: string;
  desc: string;
  treatments: string[];
};

const TAILORED_IMAGES = [
  "/wellness/tailored-1.png",
  "/wellness/tailored-2.jpg",
  "/wellness/tailored-3.jpg",
  "/wellness/tailored-4.jpg",
  "/wellness/tailored-5.jpg",
  "/wellness/tailored-6.jpg",
];

const CATEGORY_IMAGES = [
  "/wellness/massage.jpg",
  "/wellness/facials.jpg",
  "/wellness/sauna.jpg",
  "/wellness/hammam.jpg",
  "/wellness/spa-rituals.jpg",
];

function TailoredSlider({ fullHeight = false }: { fullHeight?: boolean }) {
  const len = TAILORED_IMAGES.length;
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % len), 5000);
    return () => clearInterval(id);
  }, [len]);

  return (
    <div className={`relative w-full bg-cream overflow-hidden ${fullHeight ? "h-full min-h-[320px]" : "aspect-[4/3]"}`}>
      <div className="absolute inset-0 grid">
        {TAILORED_IMAGES.map((src, i) => (
          <div
            key={src}
            className="col-start-1 row-start-1 relative transition-opacity duration-1000 ease-in-out"
            style={{ opacity: i === idx ? 1 : 0 }}
            aria-hidden={i !== idx}
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className={`object-cover ${i == 0 ? "object-bottom":" "} rounded-none`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function SpaCarousel({ categories }: { categories: Category[] }) {
  const renderGroup = (hidden: boolean) => (
    <div className="flex gap-4 sm:gap-5 pe-4 sm:pe-5" aria-hidden={hidden || undefined}>
      {categories.map((c, i) => {
        return (
          <article
            key={`${c.title}-${hidden ? "dup" : "main"}`}
            className="group w-[90vw] sm:w-[560px] md:w-[640px] lg:w-[720px] shrink-0"
          >
            {/* Header above the image */}
            <h3 className="font-maginia text-2xl md:text-3xl uppercase leading-tight text-brand mb-3">
              {c.title}
            </h3>

            <div className="relative aspect-[4/3] overflow-hidden bg-cream">
              <Image
                src={CATEGORY_IMAGES[i % CATEGORY_IMAGES.length]}
                alt={c.title}
                fill
                sizes="(max-width: 640px) 84vw, 500px"
                className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
              />

              {/* Dark overlay on hover for legibility */}
              <div className="absolute inset-0 bg-brand/50 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              {/* Treatments slide from bottom */}
              <div
                className="absolute inset-0 p-5 md:p-7 flex items-center justify-center transition-transform duration-500 ease-out translate-y-full group-hover:translate-y-0"
              >
                <ul className="max-h-full overflow-y-auto no-scrollbar flex flex-wrap justify-center gap-x-3 gap-y-2 text-[10px] sm:text-[11px] uppercase tracking-[0.08em] text-cream drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                  {c.treatments.map((tr) => (
                    <li key={tr} className="flex items-center gap-1.5">
                      <span aria-hidden="true" className="w-1 h-1 shrink-0 bg-gold" />
                      {tr}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Description below the image */}
            <p className="mt-4 text-center text-xs sm:text-sm font-light leading-relaxed text-brand">
              {c.desc}
            </p>
          </article>
        );
      })}
    </div>
  );

  return (
    <div className="spa-carousel relative w-full overflow-hidden">
      <div className="spa-marquee-track flex w-max">
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </div>
  );
}

export default function WellnessPage() {
  const t = useTranslations("Wellness");
  const categories = t.raw("spa.categories") as Category[];

  return (
    <>
      <Header />
      <main className="w-full bg-cream overflow-x-clip">
        {/* ============ HERO ============ */}
        <section className="relative w-full min-h-[62vh] md:min-h-[68vh] flex flex-col justify-start overflow-hidden bg-cream rounded-none hero-glow">
          <div className="absolute inset-0">
            <Image
              src="/wellness/hero.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-top anim-hero-bg"
            />
          </div>
          <div className="relative z-10 max-w-[1300px] mx-auto px-5 sm:px-6 md:px-12 w-full text-center pt-40 md:pt-56 pb-12">
            <h1
              className="anim-hero-rise uppercase text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-normal text-cream leading-[1.02]"
              style={{ animationDelay: "200ms" }}
            >
              <span className="font-maginia">{t("hero.title")}</span>
            </h1>
            <p
              className="anim-hero-rise text-sm sm:text-base md:text-lg text-cream max-w-2xl mx-auto font-light mt-5 leading-relaxed"
              style={{ animationDelay: "350ms" }}
            >
              {t("hero.subtitle")}
            </p>
          </div>
        </section>

        {/* ============ INTRO ============ */}
        <section className="w-full py-16 sm:py-20 md:py-24 bg-cream rounded-none">
          <div className="max-w-3xl mx-auto px-5 sm:px-6 text-center">
            <Reveal variant="up">
              <h2 className="font-maginia uppercase text-3xl sm:text-4xl md:text-5xl font-normal text-brand leading-tight">
                {t("intro.overline")}
              </h2>
            </Reveal>
            <Reveal variant="up" delay={300}>
              <p className="text-sm sm:text-base md:text-lg text-brand font-light mt-5 leading-relaxed">
                {t("intro.description")}
              </p>
            </Reveal>
          </div>
        </section>

        {/* ============ WELLNESS TAILORED TO YOU ============ */}
        <section className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-gold/15 rounded-none overflow-hidden">
          <div className="lg:col-span-5 px-6 sm:px-10 md:px-14 lg:px-12 xl:px-16 py-16 md:py-24 flex flex-col justify-start gap-10 md:gap-14">
            <Reveal variant="left">
              <div className="flex flex-col gap-4">
                <h2 className="font-maginia uppercase text-3xl sm:text-4xl md:text-5xl font-normal leading-[1.12] text-brand">
                  {t("spa.heading")}
                </h2>
                <p className="font-body font-extralight text-sm leading-7 text-brand sm:text-base sm:leading-8 max-w-md">
                  {t("spa.description")}
                </p>
              </div>
            </Reveal>

            <Reveal variant="up" delay={150}>
              <div className="grid grid-cols-2 gap-x-0">
                {(t.raw("spa.services") as string[]).map((label) => (
                  <div
                    key={label}
                    className="pt-2 pb-1 border-b border-white odd:pe-4 even:ps-4"
                  >
                    <span className="font-body font-extralight text-sm md:text-[15px] text-brand">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 relative min-h-[420px] sm:min-h-[520px] lg:min-h-[720px]">
            <TailoredSlider fullHeight />
          </div>
        </section>

        {/* ============ SPA SERVICES ============ */}
        <section className="w-full py-16 sm:py-20 md:py-24 bg-cream rounded-none overflow-hidden">
          <div className="max-w-3xl mx-auto px-5 sm:px-6 text-center mb-10 md:mb-14">
            <Reveal variant="down">
              <h2 className="font-maginia uppercase text-3xl sm:text-4xl md:text-5xl font-normal text-brand leading-tight">
                {t("spa.title")}
              </h2>
            </Reveal>
            <Reveal variant="up" delay={150}>
              <p className="text-sm sm:text-base text-brand font-light mt-4 leading-relaxed">
                {t("spa.sub")}
              </p>
            </Reveal>
          </div>

          <SpaCarousel categories={categories} />
        </section>

        {/* ============ SALON + GYM ============ */}
        <section className="w-full py-16 sm:py-20 md:py-24 bg-gold/15 rounded-none overflow-hidden">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-10 items-start">
            <Reveal variant="left" className="md:col-span-6">
              <article className="group">
                <h3 className="font-maginia uppercase text-2xl md:text-3xl text-brand leading-tight">
                  {t("salon.heading")}
                </h3>
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-cream mt-5">
                  <Image
                    src="/wellness/Hair&BeautySalon.jpeg"
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-bottom transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <p className="mt-4 text-sm text-brand font-light leading-relaxed">
                  {t("salon.description")}
                </p>
              </article>
            </Reveal>

            <Reveal variant="right" className="md:col-span-6 md:pt-10 lg:pt-12">
              <article className="group">
                <h3 className="font-maginia uppercase text-2xl md:text-3xl text-brand leading-tight">
                  {t("gym.heading")}
                </h3>
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-cream mt-5">
                  <Image
                    src="/wellness/gym.jpg"
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <p className="mt-4 text-sm text-brand font-light leading-relaxed">
                  {t("gym.description")}
                </p>
              </article>
            </Reveal>
          </div>
        </section>

        <Partners />
      </main>
      <Footer />
    </>
  );
}
