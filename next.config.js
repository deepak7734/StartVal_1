/** @type {import('next').NextConfig} */
const nextConfig = {
  // Removed 'output: export' - API routes require server-side rendering
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: { unoptimized: true },
  optimizeFonts: false,
};

module.exports = nextConfig;