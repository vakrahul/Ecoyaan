/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "via.placeholder.com" }],
    formats: ["image/avif", "image/webp"],
  },
  experimental: { optimizeCss: false },
  compiler: { removeConsole: process.env.NODE_ENV === "production" },
  poweredByHeader: false,
  compress: true,
};

module.exports = nextConfig;
