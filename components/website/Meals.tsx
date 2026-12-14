"use client";

import { site } from "@/config/site";
import { useLanguage } from "@/i18n/LanguageProvider";
import { ExternalLink } from "@/components/shared/Actions";
import { AppleArt, CarrotArt, CupArt, Leaf, PearArt, PlateArt, Star, WaveEdge } from "@/components/shared/Decor";
import { WhatsAppIcon } from "@/components/shared/Icons";
import { shape } from "@/components/shared/Shapes";

export function Meals() {
  const { t } = useLanguage();
  const m = t.meals;

  return (
    <section id="meals" className="relative overflow-hidden bg-green text-white">
      <WaveEdge className="absolute -top-px left-0 h-10" />
      <Leaf className="absolute top-16 right-[44%] w-10 rotate-45" color="#3f8b64" />
      <Leaf className="absolute right-[3%] bottom-20 w-14 -rotate-12" color="#3f8b64" />
      <Star className="absolute top-20 right-[8%] w-6" />
      <div aria-hidden="true" className="absolute -bottom-32 -left-24 size-80 rounded-[62%_38%_54%_46%/48%_58%_42%_52%] bg-green-dark" />
      {/* «горошек» на фоне */}
      <div
        aria-hidden="true"
        className="absolute top-10 right-0 h-48 w-72 opacity-25 [background-image:radial-gradient(#FFD56A_2px,transparent_2.5px)] [background-size:22px_22px]"
      />

      <div className="relative mx-auto grid max-w-[1180px] grid-cols-[0.95fr_1.05fr] items-center gap-10 px-8 pt-20 pb-20" data-reveal>
        <div className="relative mx-auto w-full max-w-[380px]">
          <div aria-hidden="true" className="absolute inset-[-6%] bg-green-dark/60" style={shape("drop")} />
          <PlateArt className="relative w-full" />
          {/* «5» в центре тарелки */}
          <div className="absolute top-[52.5%] left-[51%] -translate-x-1/2 -translate-y-1/2 text-center text-green-dark">
            <span className="block text-[78px] leading-[0.9] font-extrabold">{site.mealsPerDay}</span>
            <span className="block text-sm font-bold">{m.perDayHint}</span>
          </div>
          <AppleArt className="absolute -top-5 left-[18%] w-12 animate-float" />
          <CarrotArt className="absolute -bottom-3 left-[2%] w-12 -rotate-12" />
          <PearArt className="absolute right-[4%] -bottom-5 w-11 rotate-12" />
          <CupArt className="absolute -top-3 right-[14%] w-12" />
        </div>

        <div>
          <p className="inline-block rounded-[16px_16px_16px_4px] bg-sun px-3.5 py-1 text-[15px] font-bold text-ink">{m.eyebrow}</p>
          <h2 className="mt-3 text-[clamp(1.9rem,2.6vw,2.5rem)] leading-tight font-extrabold">{m.title}</h2>
          <p className="mt-4 max-w-[30rem] text-[17px] leading-relaxed text-white/95">{m.text}</p>
          <p className="mt-5 inline-flex max-w-[30rem] items-start gap-3 rounded-[36px_8px_36px_8px] bg-white/12 px-5 py-4 text-[17px] leading-snug font-semibold">
            <Leaf className="mt-0.5 w-5 shrink-0" color="#FFD56A" />
            {m.note}
          </p>
          <div className="mt-7">
            <ExternalLink
              href={site.whatsappUrl}
              className="focus-light inline-flex min-h-12 items-center gap-2.5 rounded-full bg-sun px-6 py-3 font-bold text-ink transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-sun-deep"
            >
              <WhatsAppIcon className="size-5" />
              {m.button}
            </ExternalLink>
          </div>
        </div>
      </div>
      <WaveEdge className="absolute -bottom-px left-0 h-10" flip />
    </section>
  );
}
