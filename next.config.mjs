/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static, served from Cloudflare Workers static assets (wrangler.jsonc).
  output: 'export',
  // No image server in a static export: images are served as-is.
  images: { unoptimized: true },
  webpack: (config, { dev }) => {
    if (!dev) {
      config.devtool = false; // Disable source maps for production
    }
    return config;
  }, // Disable source maps in production
};

export default nextConfig;
