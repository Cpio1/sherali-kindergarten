"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import type { SiteImage } from "@/lib/images";
import { buttonStyles, WhatsAppLink } from "@/components/shared/Actions";
import { Blob, Cloud, Dots, Flower, Heart, Leaf, Rainbow, Star, Sun } from "@/components/shared/Decor";
import { FramePhoto, HERO_FRAME, HERO_SIZES } from "@/components/shared/Photo";
import { ArrowRightIcon } from "@/components/shared/Icons";

const chipTones = ["bg-sun text-ink", "bg-mint text-green-dark", "bg-peach-soft text-ink"];

export function Hero({ image }: { image: SiteImage | null }) {
  const { t } = useLanguage();
  const h = t.hero;

  return (
    <section id="home" className="relative overflow-hidden">
      {/* фон */}
      <Blob className="absolute top-[-90px] right-[-120px] h-[600px] w-[640px] rotate-12" color="#FFF3DC" />
      <Blob className="absolute bottom-[-140px] left-[-120px] h-[300px] w-[320px] -rotate-12" color="#E7F1DD" />
      <svg aria-hidden="true" viewBox="0 0 400 200" className="pointer-events-none absolute top-[18%] left-[34%] w-[300px] opacity-70">
        <path d="M10 190C40 60 200 0 390 40" fill="none" stroke="#F4B89F" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" />
      </svg>
      <Cloud className="absolute top-8 left-[40%] w-24 animate-drift" color="#E7F1DD" />
      <Star className="absolute top-[5%] left-[28%] w-6" />
      <Heart className="absolute bottom-[12%] left-[44%] w-5 -rotate-12" />

      <div className="relative mx-auto grid max-w-[1180px] grid-cols-[1.05fr_0.95fr] items-center gap-12 px-8 pt-12 pb-16 xl:gap-16 xl:pt-14 xl:pb-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-mint px-4 py-1.5 text-[15px] font-bold text-green-dark">
            <Leaf className="w-4" />
            {h.eyebrow}
          </p>
          <h1 className="mt-5 text-[clamp(2.4rem,3.6vw,3.4rem)] leading-[1.1] font-extrabold tracking-[-0.01em] text-ink">
            {h.titleBefore}
            <span className="wavy-underline text-green">{h.titleAccent}</span>
            {h.titleAfter}
          </h1>
          <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-ink-soft xl:text-[19px]">{h.text}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <WhatsAppLink className={buttonStyles.primary}>{h.primary}</WhatsAppLink>
            <a href="#about" className={buttonStyles.light}>
              {h.secondary}
              <ArrowRightIcon className="size-5" />
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2.5">
            {h.chips.map((chip, i) => (
              <li
                key={chip}
                className={`rounded-full px-4 py-2 text-[15px] font-bold ${chipTones[i]} ${i === 1 ? "-rotate-2" : i === 2 ? "rotate-1" : ""}`}
              >
                {chip}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[490px]">
          <Rainbow className="absolute -top-9 left-[8%] z-10 w-28 -rotate-6" />
          <Sun className="absolute -top-8 -right-5 z-10 w-24 animate-spin-slow" />
          <div aria-hidden="true" className="blob-alt absolute inset-0 translate-x-5 translate-y-5 bg-green" />
          {/* пунктирный «след» вокруг фото */}
          <div aria-hidden="true" className="blob absolute -inset-3 -rotate-6 border-2 border-dashed border-green/30" />
          <div className="blob relative aspect-[1/1.02] overflow-hidden bg-mint ring-8 ring-white shadow-[0_30px_60px_-30px_rgba(36,60,48,0.5)]">
            <FramePhoto image={image} alt={h.photoAlt} sizes={HERO_SIZES} priority {...HERO_FRAME} />
          </div>
          <Flower className="absolute -bottom-5 left-3 z-10 w-14 animate-float" />
          <Dots className="absolute top-[22%] -left-9 w-12" color="#FFD56A" />
          <Leaf className="absolute right-8 -bottom-7 z-10 w-11 rotate-12" color="#5BAA6E" />
          <Heart className="absolute top-[46%] -right-4 z-10 w-7 rotate-12" color="#FFD56A" />
        </div>
      </div>
    </section>
  );
}
