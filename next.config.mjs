/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML for every route: crawlers and link previews get real content.
  output: 'export',
  reactStrictMode: true,
  experimental: { globalNotFound: true, inlineCss: true },
  images: { unoptimized: true }, // images are pre-built by scripts/build-images.mjs
};

export default nextConfig;
