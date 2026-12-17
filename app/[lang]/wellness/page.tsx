"use client";

import { useRef, useState } from "react";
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

function SpaCarousel({ categories }: { categories: Category[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let idx = 0;
    let best = Infinity;
    Array.from(track.children).forEach((child, i) => {
      const el = child as HTMLElement;
      const c = el.offsetLeft + el.offsetWidth / 2;
      const d = Math.abs(c - center);
      if (d < best) {
        best = d;
        idx = i;
      }
    });
    setActive(idx);
  };

  const scrollToCard = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[i] as HTMLElement | undefined;
    if (!card) return;
    const left = card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2;
    track.scrollTo({ left, behavior: "smooth" });
  };

  return (
    <div className="relative  w-full">
      <div
        ref={trackRef}
        onScroll={onScroll}
        className="relative flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar px-5 sm:px-6 md:px-12 py-2"
      >
        {categories.map((c, i) => (
          <article
            key={c.title}
            onClick={() => setOpenIdx((v) => (v === i ? null : i))}
            className={`group relative shrink-0 snap-center w-[85vw] sm:w-[420px] md:w-[480px] aspect-[3/4] overflow-hidden bg-cream cursor-pointer transition-opacity duration-500 ${
              i === active ? "opacity-100" : "opacity-40 hover:opacity-70"
            }`}
            aria-label={c.title}
          >
            <Image
              src={CATEGORY_IMAGES[i % CATEGORY_IMAGES.length]}
              alt={c.title}
              fill
              sizes="(max-width: 640px) 85vw, 480px"
              className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-brand via-brand/45 to-brand/10 opacity-90 transition-opacity duration-500 group-hover:opacity-100" />

            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 md:p-8 text-cream">
              <h3 className="font-maginia text-2xl md:text-3xl uppercase leading-tight">
                {c.title}
              </h3>
              <p className="mt-2 text-xs sm:text-sm font-light leading-relaxed text-cream/90 max-w-[38ch]">
                {c.desc}
              </p>

              <div
                className={`overflow-hidden transition-all duration-500 ${
                  openIdx === i
                    ? "max-h-56 opacity-100 mt-4"
                    : "max-h-0 opacity-0 mt-0 group-hover:max-h-56 group-hover:opacity-100 group-hover:mt-4"
                }`}
              >
                <ul className="max-h-52 overflow-y-auto no-scrollbar flex flex-wrap gap-x-3 gap-y-1.5 text-[10px] sm:text-[11px] uppercase tracking-[0.08em] text-cream/85">
                  {c.treatments.map((tr) => (
                    <li key={tr} className="flex items-center gap-1.5">
                      <span aria-hidden="true" className="w-1 h-1 shrink-0 bg-gold" />
                      {tr}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>

      <button
  type="button"
  aria-label="Previous"
  onClick={() => scrollToCard(Math.max(0, active - 1))}
  className="absolute left-2 sm:left-4 md:left-6 top-1/2 -translate-y-1/2 z-10 w-8 h-8 flex items-center justify-center text-accent-gold bg-transparent hover:bg-brand hover:text-cream rounded-full transition-colors duration-200 cursor-pointer"
>
  <svg
    className="w-6 h-6 rtl-flip"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M15 19l-7-7 7-7"
    />
  </svg>
</button>

<button
  type="button"
  aria-label="Next"
  onClick={() => scrollToCard(Math.min(categories.length - 1, active + 1))}
  className="absolute right-2 sm:right-4 md:right-6 top-1/2 -translate-y-1/2 z-10 w-8 h-8 flex items-center justify-center text-accent-gold bg-transparent hover:bg-brand hover:text-cream rounded-full transition-colors duration-200 cursor-pointer"
>
  <svg
    className="w-6 h-6 rtl-flip"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M9 5l7 7-7 7"
    />
  </svg>
</button>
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
        <section className="relative w-full min-h-[62vh] md:min-h-[68vh] flex flex-col justify-end overflow-hidden bg-cream rounded-none hero-glow">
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
          <div className="relative z-10 max-w-[1300px] mx-auto px-5 sm:px-6 md:px-12 w-full text-center pb-12 md:pb-16 pt-32">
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
        <section className="relative w-full overflow-hidden bg-gold/15 py-16 sm:py-20 md:py-24">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 md:px-12">
            <Reveal variant="up" y={20}>
              <div className="mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-start md:justify-between md:gap-12">
                <h2 className="max-w-[16ch] font-maginia text-3xl font-normal uppercase leading-[1.12] text-brand sm:text-4xl md:text-5xl lg:text-6xl">
                  {t("spa.heading")}
                </h2>
                <p className="max-w-md pb-1 text-sm leading-7 text-brand sm:text-base sm:leading-8 md:max-w-sm">
                  {t("spa.description")}
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-12">
              {TAILORED_IMAGES.map((src, i) => {
                const wide = [0, 3, 4].includes(i);
                return (
                  <Reveal
                    key={src}
                    variant={(["left", "up", "right"] as const)[i % 3]}
                    delay={(i % 2) * 120}
                    className={
                      wide
                        ? "sm:col-span-2 lg:col-span-7"
                        : "lg:col-span-5"
                    }
                  >
                    <div
                      className={`group relative overflow-hidden bg-cream ${
                        wide ? "aspect-[5/3] sm:aspect-[16/9]" : "aspect-[4/3]"
                      }`}
                    >
                      <Image
                        src={src}
                        alt=""
                        fill
                        sizes={
                          wide
                            ? "(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 58vw"
                            : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 42vw"
                        }
                        className={`object-cover  transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04] ${i === 0 ? "object-bottom" : "object-center"}`}
                      />
                    </div>
                  </Reveal>
                );
              })}
            </div>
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

          <Reveal variant="fade" delay={200}>
            <SpaCarousel categories={categories} />
          </Reveal>
        </section>

        {/* ============ SALON + GYM ============ */}
        <section className="w-full py-16 sm:py-20 md:py-24 bg-gold/15 rounded-none overflow-hidden">
          <div className="max-w-[1300px] mx-auto px-5 sm:px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {[
              { key: "salon", img: "/wellness/salon.jpg" },
              { key: "gym", img: "/wellness/gym.jpg" },
            ].map((item) => (
              <Reveal key={item.key} variant="up">
                <article className="group flex flex-col h-full">
                  <div className="relative w-full aspect-[4/3] overflow-hidden bg-cream">
                    <Image
                      src={item.img}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="pt-5">
                    <h3 className="font-maginia uppercase text-xl md:text-2xl text-brand">
                      {t(`${item.key}.heading`)}
                    </h3>
                    <p className="text-sm text-brand font-light leading-relaxed mt-2">
                      {t(`${item.key}.description`)}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <Partners />
      </main>
      <Footer />
    </>
  );
}
