import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "flagcdn.com" },
      { protocol: "https", hostname: "upload.wikimedia.org" },
    ],
  },
  poweredByHeader: false,
  compress: true,
  async redirects() {
    return [
      // www -> apex (one canonical host)
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.orvanziavisa.co.uk" }],
        destination: "https://orvanziavisa.co.uk/:path*",
        permanent: true,
      },
      // Cloudflare proxies plain-http visitors to the origin over https and reports the
      // visitor's scheme in cf-visitor; send them to https.
      {
        source: "/:path*",
        has: [{ type: "header", key: "cf-visitor", value: '.*"scheme":"http".*' }],
        destination: "https://orvanziavisa.co.uk/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    const longCache = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];
    return [
      { source: "/video/:path*", headers: longCache },
      { source: "/hero/:path*", headers: longCache },
      { source: "/icons/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=604800" }] },
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
