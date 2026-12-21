import type { NextConfig } from "next";
import { createMDX } from "fumadocs-mdx/next";

const isDevelopment = process.env.NODE_ENV === "development";

const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDevelopment ? " 'unsafe-eval'" : ""} https://chat.nestnepal.com`,
  "style-src 'self' 'unsafe-inline' https://chat.nestnepal.com",
  "img-src 'self' data: blob: https://flagcdn.com https://chat.nestnepal.com https://www.google.com https://drive.google.com https://*.googleusercontent.com",
  "font-src 'self' data: https://chat.nestnepal.com",
  "connect-src 'self' https://chat.nestnepal.com wss://chat.nestnepal.com https://api.iconify.design https://api.simplesvg.com https://api.unisvg.com",
  "frame-src 'self' https://drive.google.com https://www.google.com https://chat.nestnepal.com",
  "media-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDevelopment ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: contentSecurityPolicy,
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains; preload",
  },
  {
    key: "Cross-Origin-Opener-Policy",
    value: "same-origin",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,

  images: {
    qualities: [50, 60, 75],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "flagcdn.com",
        port: "",
        pathname: "/w20/**",
      },
    ],
    contentDispositionType: "inline",
  },

  reactCompiler: true,

  // Build spawned one worker per core (~16 x 250 MB), maxing CPU and RAM on dev machines.
  experimental: {
    cpus: 4,
    // The on-disk dev cache kept ~2 GB extra in RAM (5.2 GB -> 3.3 GB after 14 pages without it).
    turbopackFileSystemCacheForDev: false,
  },

  pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdx"],
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

const withMDX = createMDX();

export default withMDX(nextConfig);
