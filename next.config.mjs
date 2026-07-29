/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export for GitHub Pages hosting — no server, no API routes.
  // next/image isn't used anywhere in this project, so images.unoptimized
  // isn't needed; add it if next/image is introduced later.
  output: "export",
};

export default nextConfig;
