"use client";

import { site } from "@/config/site";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { SiteImage } from "@/lib/images";
import { Balloon, Cloud, Flower, Leaf, Star, WaveEdge } from "@/components/shared/Decor";
import { FactIconView } from "@/components/shared/Icons";
import { FramePhoto } from "@/components/shared/Photo";
import { factBadges, shape } from "@/components/shared/Shapes";

export function About({ image }: { image: SiteImage | null }) {
  const { t } = useLanguage();
  const a = t.about;

  return (
    <section id="about" className="relative overflow-hidden bg-mint">
      <WaveEdge className="absolute -top-px left-0 h-10" />
      <Cloud className="absolute top-14 right-[5%] w-24 animate-drift" />
      <Cloud className="absolute bottom-10 right-[38%] w-14 opacity-80" />
      <Star className="absolute bottom-16 left-[4%] w-5" color="#2F7653" />
      <div aria-hidden="true" className="absolute top-[30%] left-[-60px] size-40 rounded-full border-[14px] border-white/50" />

      <div className="relative mx-auto grid max-w-[1180px] grid-cols-[0.85fr_1.15fr] items-center gap-12 px-8 pt-20 pb-16 xl:gap-16">
        <div className="relative mx-auto w-full max-w-[400px]" data-reveal>
          {/* облако: белая кайма — та же форма чуть больше */}
          <div className="relative aspect-[5/6] bg-white p-3" style={shape("cloud")}>
            <div className="relative h-full w-full overflow-hidden bg-mint" style={shape("cloud")}>
              <FramePhoto image={image} alt={a.photoAlt} sizes="(min-width: 1024px) 400px, 90vw" variant="garden" position="50% 40%" />
            </div>
          </div>
          <div
            className="absolute -right-4 bottom-6 grid size-[140px] rotate-6 place-items-center bg-sun text-center"
            style={shape("scallop")}
          >
            <span>
              <span className="block text-[12px] leading-tight font-bold text-ink/80">{a.hoursSticker}</span>
              <span className="block text-base leading-tight font-extrabold text-ink tabular-nums">{site.hours}</span>
            </span>
          </div>
          <Flower className="absolute -top-2 -left-4 w-12" color="#FFFFFF" />
          <Leaf className="absolute -bottom-3 left-10 w-10 -rotate-12" />
          <Balloon className="absolute top-6 -right-6 w-7 rotate-6" color="#FFD56A" />
        </div>

        <div>
          <p className="text-[15px] font-bold text-green" data-reveal>
            {a.eyebrow}
          </p>
          <h2 className="mt-2 text-[clamp(1.9rem,2.6vw,2.5rem)] leading-tight font-extrabold text-ink" data-reveal>
            {a.title}
          </h2>
          <div className="mt-4 max-w-[36rem] space-y-3 text-[17px] leading-relaxed text-ink-soft" data-reveal>
            <p>{a.text}</p>
            <p>{a.text2}</p>
          </div>

          <ul className="mt-7 grid grid-cols-2 gap-x-8 gap-y-4">
            {a.facts.map((fact, i) => (
              <li
                key={fact.icon}
                className="flex items-start gap-3.5"
                data-reveal
                style={{ "--reveal-delay": `${i * 60}ms` } as React.CSSProperties}
              >
                <span className={`grid size-12 shrink-0 place-items-center text-green-dark ${factBadges[i % factBadges.length]}`}>
                  <FactIconView icon={fact.icon} className="size-6" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-ink-soft">{fact.label}</span>
                  <span className="block text-[17px] leading-snug font-bold text-ink">{fact.value}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <WaveEdge className="absolute -bottom-px left-0 h-8" flip />
    </section>
  );
}
