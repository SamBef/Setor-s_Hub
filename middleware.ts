import { NextResponse }     from 'next/server';
import type { NextRequest }  from 'next/server';
import { getToken }          from 'next-auth/jwt';

// ─── Rate limiter ─────────────────────────────────────────────────────────────
// WARNING (VULN-02): This in-memory Map is per-serverless-instance.
// On Vercel, multiple instances run in parallel — the limit is not shared.
// Before going live under real traffic, replace with Upstash Redis:
//   npm install @upstash/ratelimit @upstash/redis
//   and set UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN in env.

const requestCounts = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(key: string, limit: number, windowMs: number): boolean {
  const now   = Date.now();
  const entry = requestCounts.get(key);

  if (!entry || now > entry.resetAt) {
    requestCounts.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= limit) return false;
  entry.count++;
  return true;
}

// VULN-03 fix — use x-real-ip (set by Vercel infrastructure, cannot be spoofed)
// x-forwarded-for can be injected by the caller and must not be trusted for security decisions.
function getClientIp(req: NextRequest): string {
  return (
    req.headers.get('x-real-ip') ??
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    '127.0.0.1'
  );
}

// ─── Middleware ────────────────────────────────────────────────────────────────

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const ip           = getClientIp(req);

  if (pathname.startsWith('/api/')) {
    // VULN-04 fix — stricter limit on payment endpoints to prevent DB exhaustion
    if (pathname.startsWith('/api/payment/initiate')) {
      // 2 requests per 30 seconds per IP
      if (!checkRateLimit(`pay:${ip}`, 2, 30_000)) {
        return new Response('Too Many Requests', {
          status: 429,
          headers: { 'Retry-After': '30' },
        });
      }
    } else {
      // All other API routes — 10 requests per 10 seconds per IP
      if (!checkRateLimit(`api:${ip}`, 10, 10_000)) {
        return new Response('Too Many Requests', {
          status: 429,
          headers: { 'Retry-After': '10' },
        });
      }
    }
  }

  // Rule 3: Auth at middleware — never inside components
  if (pathname.startsWith('/admin') && !pathname.startsWith('/admin/login')) {
    const token = await getToken({
      req,
      secret: process.env.NEXTAUTH_SECRET,
    });

    if (!token || token.email !== process.env.ADMIN_EMAIL) {
      return NextResponse.redirect(new URL('/admin/login', req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/api/:path*',
  ],
};
