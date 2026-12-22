"use client";

import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Partners from "../components/Partners";
import Reveal from "../components/Reveal";

const EVENT_SECTIONS = [
  { key: "curated", image: "/events-new/curated.webp", cta: false },
  { key: "weddings", image: "/events-new/weddings.png", cta: false },
  { key: "honeymoon", image: "/events-new/honeymoon.jpg", cta: true },
];

export default function EventsPage() {
  const t = useTranslations("Events");
  const locale = useLocale();

  return (
    <>
      <Header />
      <main className="w-full bg-cream overflow-x-clip">
        {/* ============ HERO ============ */}
        <section className="relative w-full min-h-[62vh] md:min-h-[68vh] flex flex-col justify-end overflow-hidden bg-cream rounded-none hero-glow">
          <div className="absolute inset-0">
            <Image
              src="/events-new/hero.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover anim-hero-bg"
            />
          </div>
          <div className="relative z-10 max-w-[1300px] mx-auto px-5 sm:px-6 md:px-12 w-full text-center pb-12 md:pb-16 pt-32">
            <h1
              className="anim-hero-rise uppercase text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-normal text-cream leading-[1.02]"
              style={{ animationDelay: "200ms" }}
            >
              <span className="font-maginia">{t("hero.title")}</span>
            </h1>
          </div>
        </section>

        {/* ============ EVENT SECTIONS ============ */}
        <section className="w-full py-16 sm:py-20 md:py-28 bg-cream rounded-none overflow-hidden">
          <div className="max-w-[1300px] mx-auto px-5 sm:px-6 md:px-12 flex flex-col gap-16 md:gap-24">
            {EVENT_SECTIONS.map((section, i) => {
              const flip = i % 2 === 1;
              return (
                <Reveal key={section.key} variant={flip ? "right" : "left"}>
                  <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-14 items-center">
                    <div
                      className={`lg:col-span-6 ${flip ? "lg:order-2" : "lg:order-1"}`}
                    >
                      <div className="relative w-full aspect-[4/3] overflow-hidden bg-cream">
                        <Image
                          src={section.image}
                          alt=""
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover"
                        />
                      </div>
                    </div>

                    <div
                      className={`lg:col-span-6 flex flex-col ${flip ? "lg:order-1" : "lg:order-2"}`}
                    >
                      <h2 className="font-maginia uppercase text-3xl sm:text-4xl md:text-5xl font-normal text-brand leading-tight">
                        {t(`sections.${i}.title`)}
                      </h2>
                      <p className="font-body font-extralight text-[15px] sm:text-base md:text-lg text-brand leading-relaxed mt-5 md:mt-7">
                        {t(`sections.${i}.body`)}
                      </p>
                      {section.cta && (
                        <div className="mt-7 md:mt-9">
                          <a
                            href={`/${locale}/offers`}
                            className="luxe-btn inline-flex items-center justify-center bg-gold hover:bg-gold-hover text-cream font-body font-extralight text-xs uppercase tracking-[0.22em] px-9 py-4 rounded-none"
                          >
                            {t(`sections.${i}.cta`)}
                          </a>
                        </div>
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        <Partners />
      </main>
      <Footer />
    </>
  );
}
