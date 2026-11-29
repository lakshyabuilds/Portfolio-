/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static site: `next build` writes the deployable site to /out.
  output: "export",
  // Static hosting has no image optimisation server, so images are served as uploaded
  // (Pages CMS uploads land in public/uploads and are referenced as /uploads/...).
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
  poweredByHeader: false,
};

module.exports = nextConfig;
