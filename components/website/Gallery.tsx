"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import type { SiteImage } from "@/lib/images";
import { GalleryEmpty, GalleryThumb, ShowMoreButton } from "@/components/shared/GalleryParts";
import { Lightbox } from "@/components/shared/Lightbox";
import { Balloon, Bunting, Heart, Sun } from "@/components/shared/Decor";
import { useGallery } from "@/components/shared/hooks";

const INITIAL = 10;
// Лёгкая «гирлянда»: соседние фото чуть смещены по высоте и наклонены.
const tilt = ["-rotate-2", "translate-y-6 rotate-1", "-rotate-1", "translate-y-6 rotate-2", "rotate-1"];

export function Gallery({ images }: { images: SiteImage[] }) {
  const { t } = useLanguage();
  const g = useGallery(images.length, INITIAL);

  return (
    <section id="gallery" className="relative overflow-hidden">
      <Balloon className="absolute top-24 left-[2%] w-8 -rotate-6" color="#8CC58F" />
      <Heart className="absolute right-[3%] bottom-16 w-6 rotate-12" />
      <div className="relative mx-auto max-w-[1180px] px-8 pt-16 pb-12">
        <div className="mb-4 flex items-end justify-between gap-6" data-reveal>
          <div>
            <p className="text-[15px] font-bold text-green">{t.gallery.eyebrow}</p>
            <h2 className="mt-2 text-[clamp(1.9rem,2.6vw,2.5rem)] leading-tight font-extrabold text-ink">{t.gallery.title}</h2>
          </div>
          <Sun className="w-16 shrink-0 animate-spin-slow" />
        </div>

        {images.length === 0 ? (
          <GalleryEmpty />
        ) : (
          <>
            <Bunting className="mx-auto mb-6 w-[min(100%,560px)]" />
            <ul className="flex flex-wrap justify-center gap-5 pb-6">
              {images.slice(0, g.visible).map((image, i) => (
                <li key={image.src} className={`w-[calc((100%-5rem)/5)] transition-transform ${tilt[i % tilt.length]}`}>
                  <GalleryThumb image={image} index={i} onOpen={g.setOpen} sizes="(min-width: 1200px) 220px, 19vw" />
                </li>
              ))}
            </ul>
            {g.hasMore && (
              <div className="mt-8 text-center">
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
