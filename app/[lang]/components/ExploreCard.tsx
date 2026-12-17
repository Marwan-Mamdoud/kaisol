import Image from "next/image";

type ExploreCardProps = {
  img: string;
  title: string;
  desc: string;
  href: string;
};

/**
 * Card used in "Explore More" / discovery grids.
 * Matches the cards in the Offers page "Discover the KaiSol Experience" section.
 */
export default function ExploreCard({ img, title, desc, href }: ExploreCardProps) {
  return (
    <article className="flex flex-col h-full bg-transparent">
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-cream">
        <Image
          src={img}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col flex-1 justify-between border border-t-0 border-gold p-5 gap-4">
        <div className="flex flex-col gap-2">
          <h3 className="font-heading text-lg md:text-xl text-brand uppercase">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-brand font-light leading-relaxed">
            {desc}
          </p>
        </div>
        <a
          href={href}
          className="inline-flex items-center gap-2 text-brand hover:text-gold transition-colors"
        >
          <span className="text-[11px] uppercase tracking-[0.2em] leading-none">
            Explore
          </span>
          <span aria-hidden="true" className="inline-flex items-center justify-center leading-none rtl:rotate-180">→</span>
        </a>
      </div>
    </article>
  );
}
