"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import { DocumentsButton } from "@/components/shared/Actions";
import { PaperPlane, Pencil, Star } from "@/components/shared/Decor";
import { FolderIcon } from "@/components/shared/Icons";
import { shape } from "@/components/shared/Shapes";

export function Documents() {
  const { t } = useLanguage();
  const d = t.documents;

  return (
    <section id="documents" className="relative px-8 py-6">
      <div className="relative mx-auto max-w-[1080px]" data-reveal>
        <PaperPlane className="absolute -top-8 right-[22%] z-10 w-20" />
        <Pencil className="absolute -bottom-3 left-[30%] z-10 w-20 -rotate-6" />
        {/* «нашивка»: несимметричные углы и пунктирная строчка внутри */}
        <div className="relative overflow-hidden rounded-[56px_20px_56px_20px] bg-cream p-2.5">
          <div className="relative flex items-center gap-8 rounded-[48px_14px_48px_14px] border-2 border-dashed border-sun-deep/60 px-10 py-7">
            <Star className="absolute top-4 right-[34%] w-5" color="#F4B89F" />
            <span className="grid h-20 w-24 shrink-0 place-items-center bg-sun text-green-dark" style={shape("cloud")}>
              <FolderIcon className="size-9" />
            </span>
            <div className="flex-1">
              <h2 className="text-[28px] leading-tight font-extrabold text-ink">{d.title}</h2>
              <p className="mt-1 text-[17px] text-ink-soft">{d.text}</p>
            </div>
            <DocumentsButton className="shrink-0" />
          </div>
        </div>
      </div>
    </section>
  );
}
