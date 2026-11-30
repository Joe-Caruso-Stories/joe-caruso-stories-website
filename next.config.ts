import fs from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";

// The old WordPress site put every blog post at the root (joecarusostories.com/find-your-focus/)
// and also had category, tag, author and date-archive pages. Google and other
// sites still have those addresses, so send them to the new equivalents with
// permanent (SEO-preserving) redirects instead of letting them 404.
const postSlugs = fs
  .readdirSync(path.join(process.cwd(), "src/content/blog"))
  .filter((f) => f.endsWith(".md"))
  .map((f) => f.replace(/\.md$/, ""));

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // /find-your-focus  ->  /blog/find-your-focus (only the real post slugs,
      // so no other page can be caught by accident). Picks up new posts
      // automatically; harmless for ones that never lived at the root.
      ...postSlugs.map((slug) => ({
        source: `/${slug}`,
        destination: `/blog/${slug}`,
        statusCode: 301,
      })),
      // Old WordPress archive pages -> the blog index.
      { source: "/category/:path*", destination: "/blog", statusCode: 301 },
      { source: "/tag/:path*", destination: "/blog", statusCode: 301 },
      { source: "/author/:path*", destination: "/blog", statusCode: 301 },
      { source: "/:year(20\\d{2})/:month(\\d{2})", destination: "/blog", statusCode: 301 },
      { source: "/:year(20\\d{2})/:month(\\d{2})/:path*", destination: "/blog", statusCode: 301 },
    ];
  },
};

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
