"use client";

import { groups, site } from "@/config/site";
import { useLanguage } from "@/i18n/LanguageProvider";
import { buttonStyles, WhatsAppLink } from "@/components/shared/Actions";
import { Blob, Blocks, Flower, Rainbow, Squiggle, Star } from "@/components/shared/Decor";
import { groupCardStyles, shape } from "@/components/shared/Shapes";

export function Groups() {
  const { t, lang } = useLanguage();
  const g = t.groups;

  return (
    <section id="groups" className="relative overflow-hidden">
      <Blob className="absolute top-[12%] right-[-80px] h-[240px] w-[260px] -rotate-12" color="#FDE6DC" />
      <Star className="absolute top-14 left-[46%] w-5" color="#F4B89F" />

      <div className="relative mx-auto grid max-w-[1180px] grid-cols-[0.9fr_1.1fr] items-center gap-12 px-8 py-16">
        {/* крупный акцент «3 группы · 1–6 лет» */}
        <div className="relative mx-auto h-[320px] w-full max-w-[420px]" data-reveal>
          <Rainbow className="absolute -top-4 left-1/2 w-40 -translate-x-1/2" />
          <Blob className="absolute inset-x-0 top-8 bottom-0 h-[calc(100%-2rem)] w-full" color="#FFD56A" />
          <div className="absolute inset-x-0 top-8 bottom-0 flex flex-col items-center justify-center text-ink">
            <span className="text-[108px] leading-none font-extrabold tracking-tight">{site.groupsCount}</span>
            <span className="text-[28px] font-extrabold">{g.countLabel}</span>
          </div>
          <div
            className="absolute -right-1 bottom-0 grid size-[132px] -rotate-6 place-items-center bg-green text-center text-white"
            style={shape("scallop")}
          >
            <span>
              <span className="block text-[32px] leading-none font-extrabold">{g.ageValue}</span>
              <span className="text-base font-bold">{g.ageLabel}</span>
            </span>
          </div>
          <Blocks className="absolute bottom-0 -left-3 w-24" />
          <Flower className="absolute top-12 left-2 w-10" />
        </div>

        <div>
          <p className="text-[15px] font-bold text-green" data-reveal>
            {g.eyebrow}
          </p>
          <h2 className="mt-2 max-w-[30rem] text-[clamp(1.9rem,2.6vw,2.5rem)] leading-tight font-extrabold text-ink" data-reveal>
            {g.title}
          </h2>
          <div data-reveal>
            <Squiggle className="mt-4 w-28" />
          </div>
          <p className="mt-4 max-w-[32rem] text-[17px] leading-relaxed text-ink-soft" data-reveal>
            {g.text}
          </p>

          {groups.length > 0 && (
            <ul className="mt-6 grid grid-cols-3 gap-3" data-reveal>
              {groups.map((group, i) => (
                <li key={group.name.ru} className={`p-4 ${groupCardStyles[i % groupCardStyles.length]}`}>
                  <p className="font-extrabold text-ink">{group.name[lang]}</p>
                  {group.age && <p className="text-sm font-semibold text-green">{group.age[lang]}</p>}
                  {group.description && <p className="mt-1 text-sm text-ink-soft">{group.description[lang]}</p>}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-7" data-reveal>
            <WhatsAppLink className={buttonStyles.primary}>{g.button}</WhatsAppLink>
          </div>
        </div>
      </div>
    </section>
  );
}
