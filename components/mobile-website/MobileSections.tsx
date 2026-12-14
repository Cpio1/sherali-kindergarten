"use client";

import { groups, site } from "@/config/site";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { SiteImage } from "@/lib/images";
import { buttonStyles, DocumentsButton, ExternalLink, WhatsAppLink } from "@/components/shared/Actions";
import { ContactButtons, ContactList, MapWidget } from "@/components/shared/ContactParts";
import {
  AppleArt,
  Balloon,
  Blob,
  Blocks,
  Bunting,
  CarrotArt,
  Cloud,
  CupArt,
  Dots,
  Flower,
  Heart,
  Leaf,
  PaperPlane,
  PearArt,
  Rainbow,
  Star,
  Sun,
  WaveEdge,
} from "@/components/shared/Decor";
import { GalleryEmpty, GalleryThumb, ShowMoreButton } from "@/components/shared/GalleryParts";
import { ArrowRightIcon, FactIconView, FolderIcon, WhatsAppIcon } from "@/components/shared/Icons";
import { Lightbox } from "@/components/shared/Lightbox";
import { FramePhoto, HERO_FRAME, HERO_SIZES } from "@/components/shared/Photo";
import { useGallery } from "@/components/shared/hooks";
import { factBadges, groupCardStyles, shape } from "@/components/shared/Shapes";

/** Общий контейнер мобильной версии: поля 16–20 px, ограничение ширины на планшете. */
const wrap = "mx-auto w-full max-w-[680px] px-4 min-[380px]:px-5";
const h2 = "text-[clamp(1.6rem,6.4vw,2.1rem)] leading-tight font-extrabold text-ink";
const eyebrow = "text-[0.9375rem] font-bold text-green";

export function MobileHero({ image }: { image: SiteImage | null }) {
  const { t } = useLanguage();
  const h = t.hero;
  const chipTones = ["bg-sun text-ink", "bg-mint text-green-dark", "bg-peach-soft text-ink"];

  return (
    <section id="home" className="relative overflow-hidden pt-5 pb-10">
      <Blob className="absolute right-[-90px] bottom-[-40px] h-[300px] w-[280px] rotate-12" color="#FFF3DC" />
      <Star className="absolute top-6 right-5 w-5" />
      <div className={`${wrap} relative`}>
        <p className="inline-flex items-center gap-2 rounded-full bg-mint px-3.5 py-1 text-sm font-bold text-green-dark">
          <Leaf className="w-3.5" />
          {h.eyebrow}
        </p>
        <h1 className="mt-4 text-[clamp(1.85rem,8.2vw,2.6rem)] leading-[1.12] font-extrabold text-ink">
          {h.titleBefore}
          <span className="wavy-underline text-green">{h.titleAccent}</span>
          {h.titleAfter}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-soft">{h.text}</p>

        <div className="mt-6 grid gap-3 min-[520px]:grid-cols-2">
          <WhatsAppLink className={`${buttonStyles.primary} w-full`}>{h.primary}</WhatsAppLink>
          <a href="#about" className={`${buttonStyles.light} w-full`}>
            {h.secondary}
            <ArrowRightIcon className="size-5" />
          </a>
        </div>

        <ul className="mt-5 flex flex-wrap gap-2">
          {h.chips.map((chip, i) => (
            <li key={chip} className={`rounded-full px-3.5 py-1.5 text-sm font-bold ${chipTones[i]}`}>
              {chip}
            </li>
          ))}
        </ul>

        <div className="relative mx-auto mt-9 w-[86%] max-w-[420px]">
          <Rainbow className="absolute -top-6 left-[6%] z-10 w-20 -rotate-6" />
          <Sun className="absolute -top-6 -right-3 z-10 w-16" />
          <div aria-hidden="true" className="blob-alt absolute inset-0 translate-x-3 translate-y-3 bg-green" />
          <div aria-hidden="true" className="blob absolute -inset-2 -rotate-6 border-2 border-dashed border-green/30" />
          <div className="blob relative aspect-square overflow-hidden bg-mint ring-[6px] ring-white">
            <FramePhoto image={image} alt={h.photoAlt} sizes={HERO_SIZES} priority {...HERO_FRAME} />
          </div>
          <Flower className="absolute -bottom-3 -left-1 z-10 w-10" />
          <Heart className="absolute top-[48%] -right-2 z-10 w-5 rotate-12" color="#FFD56A" />
        </div>
      </div>
    </section>
  );
}

export function MobileAbout({ image }: { image: SiteImage | null }) {
  const { t } = useLanguage();
  const a = t.about;

  return (
    <section id="about" className="relative overflow-hidden bg-mint pt-12 pb-14">
      <WaveEdge className="absolute -top-px left-0 h-6" />
      <Cloud className="absolute top-8 right-4 w-14" />
      <div aria-hidden="true" className="absolute top-[42%] right-[-40px] size-24 rounded-full border-[10px] border-white/50" />
      <div className={wrap}>
        <p className={eyebrow} data-reveal>
          {a.eyebrow}
        </p>
        <h2 className={`${h2} mt-1.5`} data-reveal>
          {a.title}
        </h2>

        <div className="relative mx-auto mt-6 w-[88%] max-w-[360px]" data-reveal>
          {/* фото-облако с белой каймой */}
          <div className="relative aspect-[1/1] bg-white p-2" style={shape("cloud")}>
            <div className="relative h-full w-full overflow-hidden bg-mint" style={shape("cloud")}>
              <FramePhoto image={image} alt={a.photoAlt} sizes="(min-width: 640px) 360px, 80vw" variant="garden" position="50% 45%" />
            </div>
          </div>
          <div
            className="absolute right-0 -bottom-3 grid size-[112px] rotate-6 place-items-center bg-sun text-center"
            style={shape("scallop")}
          >
            <span>
              <span className="block text-[11px] leading-tight font-bold text-ink/80">{a.hoursSticker}</span>
              <span className="block text-[13px] leading-tight font-extrabold text-ink tabular-nums">{site.hours}</span>
            </span>
          </div>
          <Leaf className="absolute -bottom-2 left-4 w-9 -rotate-12" />
        </div>

        <div className="mt-9 space-y-3 text-base leading-relaxed text-ink-soft" data-reveal>
          <p>{a.text}</p>
          <p>{a.text2}</p>
        </div>

        <ul className="mt-6 grid gap-2.5 min-[520px]:grid-cols-2">
          {a.facts.map((fact, i) => (
            <li
              key={fact.icon}
              className={`flex items-center gap-3 bg-white/70 p-2.5 pr-3 ${i % 2 ? "rounded-[999px_20px_20px_999px]" : "rounded-[20px_999px_999px_20px]"}`}
              data-reveal
            >
              <span className={`grid size-11 shrink-0 place-items-center text-green-dark ${factBadges[i % factBadges.length]}`}>
                <FactIconView icon={fact.icon} className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-[0.8125rem] font-semibold text-ink-soft">{fact.label}</span>
                <span className="block leading-snug font-bold text-ink">{fact.value}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <WaveEdge className="absolute -bottom-px left-0 h-6" flip />
    </section>
  );
}

export function MobileGroups() {
  const { t, lang } = useLanguage();
  const g = t.groups;

  return (
    <section id="groups" className="relative overflow-hidden py-12">
      <Blob className="absolute top-4 right-[-70px] h-[180px] w-[190px] -rotate-12" color="#FDE6DC" />
      <div className={`${wrap} relative`}>
        <div data-reveal>
          <Star className="absolute top-1 right-5 w-5" color="#F4B89F" />
          <p className={eyebrow}>{g.eyebrow}</p>
          <h2 className={`${h2} mt-1.5 pr-6`}>{g.title}</h2>

          <div className="relative mt-8 flex items-center justify-center gap-3 sm:gap-8">
            <Rainbow className="absolute -top-6 left-[12%] w-16" />
            <div className="relative grid h-32 max-w-[230px] flex-1 place-items-center">
              <Blob className="absolute inset-0 h-full w-full" color="#FFD56A" />
              <span className="relative text-center text-ink">
                <span className="block text-[60px] leading-none font-extrabold">{site.groupsCount}</span>
                <span className="text-[18px] font-extrabold">{g.countLabel}</span>
              </span>
            </div>
            <div
              className="grid size-[112px] shrink-0 -rotate-6 place-items-center bg-green text-center text-white"
              style={shape("scallop")}
            >
              <span>
                <span className="block text-[26px] leading-none font-extrabold">{g.ageValue}</span>
                <span className="text-[15px] font-bold">{g.ageLabel}</span>
              </span>
            </div>
            <Blocks className="absolute -bottom-5 left-0 w-14" />
          </div>

          <p className="mt-9 text-base leading-relaxed text-ink-soft">{g.text}</p>

          {groups.length > 0 && (
            <ul className="mt-5 grid gap-2.5">
              {groups.map((group, i) => (
                <li key={group.name.ru} className={`px-4 py-3 ${groupCardStyles[i % groupCardStyles.length]}`}>
                  <p className="font-extrabold text-ink">{group.name[lang]}</p>
                  {group.age && <p className="text-sm font-semibold text-green">{group.age[lang]}</p>}
                  {group.description && <p className="mt-1 text-sm text-ink-soft">{group.description[lang]}</p>}
                </li>
              ))}
            </ul>
          )}

          <WhatsAppLink className={`${buttonStyles.primary} mt-6 w-full`}>{g.button}</WhatsAppLink>
        </div>
      </div>
    </section>
  );
}

export function MobileMeals() {
  const { t } = useLanguage();
  const m = t.meals;

  return (
    <section id="meals" className="relative overflow-hidden bg-green pt-14 pb-14 text-white">
      <WaveEdge className="absolute -top-px left-0 h-6" />
      <Leaf className="absolute top-8 -right-3 w-14 rotate-45" color="#3f8b64" />
      <div aria-hidden="true" className="absolute -bottom-24 -left-20 size-40 rounded-[62%_38%_54%_46%/48%_58%_42%_52%] bg-green-dark" />
      <div className={wrap}>
        <div className="a11y-stack flex items-center gap-4" data-reveal>
          <div className="relative grid size-[120px] shrink-0 place-items-center text-green-dark">
            <div aria-hidden="true" className="absolute inset-0 bg-white/15" style={shape("scallop")} />
            <div aria-hidden="true" className="absolute inset-[9px] rounded-full bg-milk" />
            <span className="relative text-center">
              <span className="block text-[52px] leading-[0.9] font-extrabold">{site.mealsPerDay}</span>
              <span className="block text-[12px] font-bold">{m.perDayHint}</span>
            </span>
            <AppleArt className="absolute -top-3 -right-3 w-10" />
          </div>
          <div className="min-w-0">
            <p className="inline-block rounded-full bg-sun px-3 py-0.5 text-sm font-bold text-ink">{m.eyebrow}</p>
            <h2 className="mt-2 text-[clamp(1.45rem,6vw,2rem)] leading-tight font-extrabold">{m.title}</h2>
          </div>
        </div>

        <p className="mt-6 text-base leading-relaxed text-white/95" data-reveal>
          {m.text}
        </p>
        <p className="mt-4 flex items-start gap-3 rounded-[28px_8px_28px_8px] bg-white/12 px-4 py-3.5 font-semibold" data-reveal>
          <Leaf className="mt-0.5 w-4 shrink-0" color="#FFD56A" />
          {m.note}
        </p>

        <div aria-hidden="true" className="mt-6 flex items-end justify-center gap-5">
          <CarrotArt className="w-10 -rotate-12" />
          <CupArt className="w-11" />
          <PearArt className="w-9 rotate-6" />
        </div>

        <ExternalLink
          href={site.whatsappUrl}
          className="focus-light mt-6 flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-sun px-6 py-3 font-bold text-ink"
        >
          <WhatsAppIcon className="size-5" />
          {m.button}
        </ExternalLink>
      </div>
      <WaveEdge className="absolute -bottom-px left-0 h-6" flip />
    </section>
  );
}

export function MobileGallery({ images }: { images: SiteImage[] }) {
  const { t } = useLanguage();
  const g = useGallery(images.length, 4);

  return (
    <section id="gallery" className="relative overflow-hidden py-12">
      <Balloon className="absolute top-20 right-3 w-6 rotate-6" color="#8CC58F" />
      <div className={wrap}>
        <div className="a11y-stack mb-6 flex items-end justify-between gap-3" data-reveal>
          <div>
            <p className={eyebrow}>{t.gallery.eyebrow}</p>
            <h2 className={`${h2} mt-1.5`}>{t.gallery.title}</h2>
          </div>
          <Sun className="mr-6 w-11 shrink-0" />
        </div>

        {images.length === 0 ? (
          <GalleryEmpty compact />
        ) : (
          <>
            <Bunting className="mx-auto mb-4 w-[min(100%,360px)]" />
            {/* две колонки; правая чуть ниже — живая «лесенка», без наложений */}
            <ul className="flex flex-wrap justify-center gap-x-3 gap-y-4 pb-5">
              {images.slice(0, g.visible).map((image, i) => (
                <li key={image.src} className={`w-[calc((100%-0.75rem)/2)] ${i % 2 ? "translate-y-5" : ""}`}>
                  <GalleryThumb image={image} index={i} onOpen={g.setOpen} sizes="(min-width: 680px) 320px, 46vw" />
                </li>
              ))}
            </ul>
            {g.hasMore && (
              <div className="mt-6 text-center">
                <ShowMoreButton expanded={g.expanded} onClick={() => g.setExpanded(!g.expanded)} />
              </div>
            )}
          </>
        )}
      </div>
      {g.open !== null && <Lightbox images={images} index={g.open} onClose={g.close} onStep={g.step} />}
    </section>
  );
}

export function MobileDocuments() {
  const { t } = useLanguage();
  const d = t.documents;

  return (
    <section id="documents" className="pt-2 pb-4">
      <div className={`${wrap} relative`}>
        <PaperPlane className="absolute -top-5 right-6 z-10 w-14" />
        <div className="rounded-[40px_14px_40px_14px] bg-cream p-2" data-reveal>
          <div className="rounded-[34px_10px_34px_10px] border-2 border-dashed border-sun-deep/60 p-4">
          <div className="a11y-stack flex items-center gap-4">
            <span className="grid h-14 w-16 shrink-0 place-items-center bg-sun text-green-dark" style={shape("cloud")}>
              <FolderIcon className="size-7" />
            </span>
            <div className="min-w-0">
              <h2 className="text-2xl leading-tight font-extrabold text-ink">{d.title}</h2>
              <p className="text-[0.9375rem] leading-snug text-ink-soft">{d.text}</p>
            </div>
          </div>
          <DocumentsButton className="mt-4 w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function MobileContacts() {
  const { t } = useLanguage();
  const c = t.contacts;

  return (
    <section id="contacts" className="relative overflow-hidden pt-10 pb-12">
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[42%] bg-mint">
        <WaveEdge className="absolute -top-6 left-0 h-6" color="#E7F1DD" flip />
      </div>
      <Cloud className="absolute top-8 -right-6 w-20" color="#E7F1DD" />
      <Dots className="absolute right-4 bottom-8 w-10" color="#FFD56A" />
      <div className={`${wrap} relative`}>
        <div data-reveal>
          <p className={eyebrow}>{c.eyebrow}</p>
          <h2 className={`${h2} mt-1.5`}>{c.title}</h2>
          <p className="mt-2 text-base text-ink-soft">{c.text}</p>
        </div>

        <div className="mt-6" data-reveal>
          <ContactButtons columns="grid-cols-1 min-[520px]:grid-cols-2" />
        </div>

        <div className="mt-6 rounded-[40px_40px_40px_10px] bg-white p-5 shadow-[0_16px_40px_-28px_rgba(36,60,48,0.4)]" data-reveal>
          <ContactList dense />
        </div>

        <MapWidget className="mt-6 h-[300px]" />
      </div>
    </section>
  );
}
