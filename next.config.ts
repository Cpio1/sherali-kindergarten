import type { NextConfig } from "next";

// Сайт публикуется на GitHub Pages по адресу https://cpio1.github.io/sherali-kindergarten/
const basePath = "/sherali-kindergarten";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: {
    // На статическом хостинге нет сервера оптимизации изображений.
    unoptimized: true,
  },
  env: {
    // Нужен для путей к файлам из public: next/image и <img> не добавляют basePath к строковым src.
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
