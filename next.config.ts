import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allow the local placeholder SVGs under /public/projects to render through
    // next/image. These are first-party, self-authored files; the CSP below
    // neutralizes scripts/external refs so it's safe.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
