/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: `npm run build` writes the whole site to ./out —
  // plain HTML/CSS/JS + media that any host (Hostinger, Vercel, etc.) can serve.
  output: 'export',
  // Each page becomes a folder with index.html (/robots/ → out/robots/index.html),
  // which shared hosting serves without extra rewrite rules.
  trailingSlash: true,
  // No image server on static hosting: images are served as-is from /public.
  images: { unoptimized: true },
};

module.exports = nextConfig;
