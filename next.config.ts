import type { NextConfig } from "next";

/**
 * Статический экспорт для GitHub Pages на собственном домене darynbk.edu.kz.
 * Сайт работает из корня "/", поэтому basePath не задаётся.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
