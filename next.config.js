/** @type {import('next').NextConfig} */

// Security headers applied to every route.
// NOTE: Content-Security-Policy is intentionally NOT enforced here yet. The
// embedded Sanity Studio at /studio loads from cdn.sanity.io, talks to
// *.api.sanity.io, and uses inline styles, so an untested CSP would break it.
// Roll one out in Report-Only first, watch the reports, then enforce.
const securityHeaders = [
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
