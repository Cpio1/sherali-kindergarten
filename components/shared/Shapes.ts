/**
 * Органические формы для фотографий и плашек: облако, волна, «печенька» с фестонами, капля, пятно.
 * Это SVG-маски (mask-image), растянутые на элемент: форма подстраивается под любые размеры,
 * а содержимое (фото, текст) не искажается. Работает в Chrome, Safari (с префиксом -webkit-) и Firefox.
 */

export type ShapeName = "cloud" | "wave" | "scallop" | "blob" | "drop";

const r = (n: number) => Math.round(n * 100) / 100;

function scallop(bumps: number) {
  const R = 40;
  const bump = r(((Math.PI * R) / bumps) * 1.12);
  const circles = Array.from({ length: bumps }, (_, i) => {
    const a = (i / bumps) * Math.PI * 2;
    return `<circle cx='${r(50 + R * Math.cos(a))}' cy='${r(50 + R * Math.sin(a))}' r='${bump}'/>`;
  }).join("");
  return `<circle cx='50' cy='50' r='${R}'/>${circles}`;
}

function wave() {
  // Волнистые верх и низ, прямые бока со скруглением.
  const top: string[] = [];
  const bottom: string[] = [];
  for (let x = 0; x <= 100; x += 2) {
    top.push(`${x} ${r(5 + 3.2 * Math.sin((x / 100) * Math.PI * 4))}`);
    bottom.push(`${100 - x} ${r(95 + 3.2 * Math.sin(((100 - x) / 100) * Math.PI * 4 + Math.PI))}`);
  }
  return `<path d='M${top.join(" L")} L${bottom.join(" L")} Z'/>`;
}

const shapes: Record<ShapeName, string> = {
  cloud:
    "<rect x='14' y='22' width='72' height='58' rx='12'/>" +
    "<circle cx='30' cy='30' r='22'/><circle cx='56' cy='24' r='24'/><circle cx='79' cy='36' r='21'/>" +
    "<circle cx='21' cy='58' r='21'/><circle cx='81' cy='62' r='19'/>" +
    "<circle cx='38' cy='77' r='23'/><circle cx='64' cy='78' r='22'/>",
  wave: wave(),
  scallop: scallop(14),
  blob: "<path d='M81.5 20.5c11 12 15 31 8 47s-26 29-45 28S8 80 4.5 62 8.5 23 22.5 12.5s48-4 59 8Z'/>",
  drop: "<path d='M50 2C64 18 96 40 96 64a46 36 0 0 1-92 0C4 40 36 18 50 2Z'/>",
};

const cache = new Map<ShapeName, React.CSSProperties>();

/** Inline-стиль маски нужной формы. */
export function shape(name: ShapeName): React.CSSProperties {
  const hit = cache.get(name);
  if (hit) return hit;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'>${shapes[name]}</svg>`;
  const url = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  const style: React.CSSProperties = {
    maskImage: url,
    WebkitMaskImage: url,
    maskSize: "100% 100%",
    WebkitMaskSize: "100% 100%",
    maskRepeat: "no-repeat",
    WebkitMaskRepeat: "no-repeat",
    maskPosition: "center",
    WebkitMaskPosition: "center",
  };
  cache.set(name, style);
  return style;
}

/**
 * Формы миниатюр галереи: чередуются, чтобы ряд не выглядел шаблонно.
 * Маски — для «облака», «волны» и фестонов; остальное — несимметричные border-radius.
 */
export const galleryShapes: { mask?: ShapeName; radius?: string }[] = [
  { radius: "rounded-[50%_50%_46%_54%/58%_58%_42%_42%]" }, // яйцо
  { mask: "wave" },
  { radius: "rounded-t-[50%_40%] rounded-b-[28px]" }, // арка
  { mask: "cloud" },
  { radius: "rounded-[64px_14px_64px_14px]" }, // листок
  { mask: "scallop" },
];

/** Иконки фактов: каждая в своей форме — круг, пятно, капля, листок. */
export const factBadges = [
  "bg-sun rounded-full",
  "bg-white rounded-[62%_38%_54%_46%/48%_58%_42%_52%]",
  "bg-peach-soft rounded-[50%_50%_50%_12%]",
  "bg-white rounded-[16px_50%_16px_50%]",
  "bg-sun rounded-[44%_56%_38%_62%/60%_42%_58%_40%]",
  "bg-peach-soft rounded-full",
];

/** Карточки групп (появятся, когда данные будут в config/site.ts) — каждая своей формы и цвета. */
export const groupCardStyles = [
  "bg-sun/70 rounded-[36px_36px_36px_8px]",
  "bg-mint rounded-[50%_50%_28px_28px/36%_36%_28px_28px]",
  "bg-peach-soft rounded-[8px_36px_36px_36px]",
];
