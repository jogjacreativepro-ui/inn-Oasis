import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Situs statis: `npm run build` menghasilkan folder out/ berisi HTML/CSS/JS yang diunggah ke public_html (Rumahweb).
  output: "export",
  // /homes/ -> homes/index.html, cocok dengan hosting Apache/LiteSpeed tanpa aturan rewrite
  trailingSlash: true,
  // Tidak ada server untuk optimasi gambar; foto sudah diproses ke WebP oleh `npm run media:import`
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
