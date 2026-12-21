/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://futurelabs.ng", // ✅ or your custom domain
  generateRobotsTxt: true,
  generateIndexSitemap: true,
  exclude: ["/404", "/_not-found", "/course-details"], // Optional
  sitemapSize: 7000,
  // Static export: write sitemap and robots.txt next to the exported pages.
  outDir: "out",
};
