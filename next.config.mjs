// Static export so it can be hosted free on GitHub Pages / Netlify / Vercel.
// For GitHub Pages under a repo name, build with: NEXT_PUBLIC_BASE_PATH=/repo-name
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  basePath,
  trailingSlash: true,
};

export default nextConfig;
