"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import { ContactButtons, ContactList, MapWidget } from "@/components/shared/ContactParts";
import { Cloud, Dots, Flower, Heart, Leaf, Sun, WaveEdge } from "@/components/shared/Decor";

export function Contacts() {
  const { t } = useLanguage();
  const c = t.contacts;

  return (
    <section id="contacts" className="relative overflow-hidden">
      {/* нижняя половина фона — мятная волна */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[46%] bg-mint">
        <WaveEdge className="absolute -top-10 left-0 h-10" color="#E7F1DD" flip />
      </div>
      <Sun className="absolute top-10 right-[-24px] w-20 animate-spin-slow" />
      <Cloud className="absolute top-[38%] left-[-16px] w-28" color="#FFF3DC" />
      <Dots className="absolute right-[6%] bottom-12 w-12" color="#FFD56A" />

      <div className="relative mx-auto max-w-[1180px] px-8 pt-14 pb-16">
        <div className="max-w-[40rem]" data-reveal>
          <p className="text-[15px] font-bold text-green">{c.eyebrow}</p>
          <h2 className="mt-2 text-[clamp(1.9rem,2.6vw,2.5rem)] leading-tight font-extrabold text-ink">{c.title}</h2>
          <p className="mt-3 text-[17px] text-ink-soft">{c.text}</p>
        </div>

        <div className="mt-8 grid grid-cols-[1fr_1.05fr] items-start gap-10">
          <div className="relative" data-reveal>
            <Heart className="absolute -top-3 -left-3 z-10 w-8 -rotate-12" color="#FFD56A" />
            <div className="rounded-[48px_48px_48px_12px] bg-white p-8 shadow-[0_20px_50px_-30px_rgba(36,60,48,0.35)]">
              <ContactList />
            </div>
          </div>
          <div className="relative rounded-[24px_72px_24px_72px] bg-cream p-8" data-reveal>
            <Leaf className="absolute -top-5 right-10 w-11 rotate-12" />
            <Flower className="absolute -bottom-5 left-16 w-11" />
            <ContactButtons columns="grid-cols-2" />
          </div>
        </div>

        <MapWidget className="mt-10 h-[360px]" />
      </div>
    </section>
  );
}
