import type { NextConfig } from 'next';

// VULN-06 fix: separate CSP for /studio (needs unsafe-eval for Sanity) vs everywhere else
const baseCSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com https://fonts.sanity.io",
  "img-src 'self' data: blob: https://cdn.sanity.io https://lh3.googleusercontent.com",
  // VULN-05 fix: removed api.paystack.co, js.paystack.co, ipapi.co — none are used
  "connect-src 'self' https://*.sanity.io wss://*.sanity.io https://expresspaygh.com https://v6.exchangerate-api.com",
  "worker-src 'self' blob:",
  // VULN-05 fix: removed frame-src js.paystack.co
  "frame-ancestors 'none'",
].join('; ');

// Studio gets unsafe-eval (required by Sanity's code editor internals)
const studioCSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com https://fonts.sanity.io",
  "img-src 'self' data: blob: https://cdn.sanity.io https://lh3.googleusercontent.com",
  "connect-src 'self' https://*.sanity.io wss://*.sanity.io",
  "worker-src 'self' blob:",
  "frame-ancestors 'none'",
].join('; ');

const baseHeaders = [
  { key: 'X-DNS-Prefetch-Control',    value: 'on' },
  { key: 'X-Frame-Options',           value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options',    value: 'nosniff' },
  { key: 'Referrer-Policy',           value: 'strict-origin-when-cross-origin' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'Permissions-Policy',        value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig: NextConfig = {
  async headers() {
    return [
      // Studio — gets unsafe-eval, but only /studio/* routes
      {
        source:  '/studio/:path*',
        headers: [...baseHeaders, { key: 'Content-Security-Policy', value: studioCSP }],
      },
      // Everything else — no unsafe-eval
      {
        source:  '/((?!studio).*)',
        headers: [...baseHeaders, { key: 'Content-Security-Policy', value: baseCSP }],
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        port:     '',
        pathname: '/images/**',
      },
    ],
  },
  transpilePackages: ['next-sanity'],
};

export default nextConfig;
