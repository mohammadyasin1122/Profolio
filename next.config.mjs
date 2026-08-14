/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Emit a fully static site into out/ — every route in this project is
  // prerendered, so no server runtime is needed. Works on Cloudflare Pages,
  // GitHub Pages or any static host, and Vercel serves it just the same.
  output: "export",

  // The static export has no image optimizer behind it, so serve the
  // originals as-is.
  images: { unoptimized: true },
};

export default nextConfig;
