/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Plain static site: `npm run build` writes HTML/CSS/JS into ./out, which any
  // static host (Vercel, Netlify, GitHub Pages, cPanel) can serve as-is.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
