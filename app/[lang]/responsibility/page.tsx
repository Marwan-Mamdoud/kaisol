import Image from "next/image";
import { useTranslations } from "next-intl";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Partners from "../components/Partners";
import Reveal from "../components/Reveal";

const RESPONSIBILITY_SECTIONS = [
  {
    key: "greenerFuture",
    image: "/gallary/photo-03.png",
  },
  {
    key: "conservingResources",
    image: "/gallary/photo-14.png",
  },
  {
    key: "loveFoodHateWaste",
    image: "/gallary/photo-20.png",
  },
  {
    key: "recycling",
    image: "/gallary/photo-22.png",
  },
  {
    key: "protectingCultureHeritage",
    image: "/gallary/photo-28.png",
  },
];

export default function ResponsibilityPage() {
  const t = useTranslations("Responsibility");

  return (
    <>
      <Header />
      <main className="w-full bg-cream overflow-x-clip">
        {/* ============ HERO ============ */}
        <section className="relative w-full min-h-[62vh] md:min-h-[68vh] flex flex-col justify-end overflow-hidden bg-cream rounded-none hero-glow">
          <div className="absolute inset-0">
            <Image
              src="/gallary/photo-08.png"
              alt={t("hero.alt")}
              fill
              priority
              sizes="100vw"
              className="object-cover anim-hero-bg"
            />
          </div>
          <div className="relative z-10 hero-copy max-w-[1300px] mx-auto px-5 sm:px-6 md:px-12 w-full text-center pb-12 md:pb-16 pt-32">
            <h1 className="anim-hero-rise uppercase text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-normal text-cream leading-[1.02]">
              <span className="font-heading font-light">{t("hero.title")}</span>
            </h1>
          </div>
        </section>

        {/* ============ RESPONSIBILITY CONTENT ============ */}
        {RESPONSIBILITY_SECTIONS.map((section, index) => {
          const reverse = index % 2 === 1;
          const isShaded = index % 2 === 1;

          return (
            <section
              key={section.key}
              className={`responsibility-section w-full py-16 sm:py-20 md:py-28 rounded-none overflow-hidden ${
                isShaded ? "bg-gold/15" : "bg-cream"
              }`}
            >
              <div className="max-w-[1300px] mx-auto px-5 sm:px-6 md:px-12">
                <Reveal variant="up" delay={100}>
                  <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-14 items-center">
                    <div
                      className={`lg:col-span-5 ${reverse ? "lg:order-2" : "lg:order-1"}`}
                    >
                      <div className="relative w-full aspect-[4/3] overflow-hidden bg-cream rounded-none">
                        <Image
                          src={section.image}
                          alt={t(`sections.${index}.alt`)}
                          fill
                          sizes="(max-width: 1024px) 100vw, 42vw"
                          className="object-cover"
                        />
                      </div>
                    </div>

                    <div
                      className={`lg:col-span-7 flex flex-col ${reverse ? "lg:order-1" : "lg:order-2"}`}
                    >
                      <h2 className="font-heading uppercase text-3xl sm:text-4xl md:text-5xl font-light text-brand leading-[1.05]">
                        {t(`sections.${index}.title`)}
                      </h2>
                      <p className="text-[15px] sm:text-base md:text-lg text-brand font-light leading-relaxed mt-6 md:mt-8">
                        {t(`sections.${index}.body`)}
                      </p>
                    </div>
                  </article>
                </Reveal>
              </div>
            </section>
          );
        })}

        <Partners />
      </main>
      <Footer />
    </>
  );
}
