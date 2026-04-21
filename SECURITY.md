# SECURITY
## Setor's Hub MVP — Rules, Threat Model & Implementation

---

## The Eight Rules

These apply to every file, every route, every session. No exceptions.

```
RULE 01 — Never trust client prices
          Recalculate every order total server-side from Sanity.
          The client cart value is completely ignored.

RULE 02 — Never confirm orders from redirect URLs
          /checkout/success is UI only — shows "processing".
          Orders are created exclusively in the Paystack webhook handler.

RULE 03 — Authenticate at middleware — not inside components
          middleware.ts enforces /admin/* protection.
          A component-level auth check can be bypassed by direct URL.

RULE 04 — Use timingSafeEqual for HMAC comparison
          JavaScript !== enables timing attacks on signature strings.
          crypto.timingSafeEqual() is the only safe option.

RULE 05 — Return 200 on duplicate webhooks
          .onConflictDoNothing() handles duplicates silently.
          Returning 4xx or 5xx causes Paystack to retry indefinitely.

RULE 06 — DATABASE_URL is never NEXT_PUBLIC_
          Neon connection string is server-side only.
          Never prefix it. Never import it in a client component.

RULE 07 — Never use dangerouslySetInnerHTML
          All Sanity rich text rendered via SafePortableText component.
          ESLint rule blocks dangerouslySetInnerHTML codebase-wide.

RULE 08 — Handle third-party failures gracefully
          ipapi.co timeout → fallback to USD.
          Exchangerate-API error → fallback rate of 1.
          Resend failure → log, do not crash the payment flow.
```

---

## Threat Model

| Threat | Attack Vector | Defence |
|---|---|---|
| Price manipulation | Set `CURRENCIES.GBP.rate = 0.001` in browser DevTools | Server recalculates from Sanity — client total ignored |
| Payment bypass | Visit `/checkout/success?ref=anything` | Success page is UI only — webhook is the only order trigger |
| Forged webhook | POST a fake Paystack event to `/api/payment/webhook` | HMAC-SHA512 signature verified with `timingSafeEqual` |
| Replay attack | Paystack fires same webhook multiple times | `.onConflictDoNothing()` — unique `reference` constraint |
| Admin access | Visit `/admin/orders` directly | Next.js middleware enforces `ADMIN_EMAIL` authentication |
| Stored XSS | Malicious script in Sanity rich text field | `@portabletext/react` — never `dangerouslySetInnerHTML` |
| File upload attack | SVG with JavaScript payload uploaded to CMS | Sanity `accept` whitelist: JPEG, PNG, WebP only |
| Clickjacking | Site embedded in invisible iframe | `X-Frame-Options: SAMEORIGIN` header |
| API flooding | Bot hammers `/api/payment/initiate` | Rate limiting: 10 requests per 10 seconds per IP |
| Secret exposure | `DATABASE_URL` leaked to browser bundle | Never prefixed with `NEXT_PUBLIC_` |
| Timing attack | Signature comparison with `!==` | `crypto.timingSafeEqual()` always |

---

## Security Headers

```typescript
// next.config.ts
const securityHeaders = [
  { key: 'X-DNS-Prefetch-Control',    value: 'on' },
  { key: 'X-Frame-Options',           value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options',    value: 'nosniff' },
  { key: 'Referrer-Policy',           value: 'strict-origin-when-cross-origin' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'Permissions-Policy',        value: 'camera=(), microphone=(), geolocation=()' },
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://js.paystack.co",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      "img-src 'self' data: https://cdn.sanity.io blob:",
      "connect-src 'self' https://api.paystack.co https://ipapi.co https://v6.exchangerate-api.com",
      "frame-src https://js.paystack.co",
    ].join('; '),
  },
];

export default {
  async headers() {
    return [{ source: '/(.*)', headers: securityHeaders }];
  },
} satisfies NextConfig;
```

---

## Admin Authentication

```typescript
// middleware.ts
import { NextResponse }    from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken }        from 'next-auth/jwt';

export async function middleware(req: NextRequest) {
  if (req.nextUrl.pathname.startsWith('/admin')) {
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
    if (!token || token.email !== process.env.ADMIN_EMAIL) {
      return NextResponse.redirect(new URL('/admin/login', req.url));
    }
  }
  return NextResponse.next();
}

export const config = { matcher: ['/admin/:path*'] };
```

---

## Rate Limiting

```typescript
// middleware.ts (extend above)
import { Ratelimit } from '@upstash/ratelimit';
import { Redis }     from '@upstash/redis';

const ratelimit = new Ratelimit({
  redis:   Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(10, '10 s'),
});

// Before auth check:
if (req.nextUrl.pathname.startsWith('/api/')) {
  const ip = req.ip ?? '127.0.0.1';
  const { success } = await ratelimit.limit(`api:${ip}`);
  if (!success) return new Response('Too Many Requests', { status: 429 });
}
```

---

## Webhook Signature Verification

```typescript
// Always — no exceptions
import { createHmac, timingSafeEqual } from 'crypto';

const hash    = createHmac('sha512', process.env.PAYSTACK_SECRET_KEY!)
                  .update(rawBody).digest('hex');
const hashBuf = Buffer.from(hash,                   'hex');
const sigBuf  = Buffer.from(incomingSignature ?? '', 'hex');

if (hashBuf.length !== sigBuf.length || !timingSafeEqual(hashBuf, sigBuf)) {
  return new Response('Unauthorized', { status: 401 });
}
```

---

## Safe Rich Text

```tsx
// components/ui/SafePortableText.tsx
import { PortableText } from '@portabletext/react';

const components = {
  block: {
    normal: ({ children }: any) => <p className="body-md mb-4">{children}</p>,
    h2:     ({ children }: any) => <h2 className="heading-xl mb-3">{children}</h2>,
  },
  marks: {
    link: ({ value, children }: any) => {
      const href = String(value?.href ?? '');
      const safe = href.startsWith('http://') || href.startsWith('https://') ? href : '#';
      return <a href={safe} rel="noopener noreferrer" target="_blank">{children}</a>;
    },
  },
};

export function SafePortableText({ value }: { value: any[] }) {
  return <PortableText value={value} components={components} />;
}
```

**ESLint rule — enforced codebase-wide:**

```json
{
  "rules": { "react/no-danger": "error" }
}
```

---

## Input Validation

```typescript
// Always sanitize cart items before using server-side
const sanitizeItem = (item: unknown) => {
  const i = item as Record<string, unknown>;
  return {
    productId: String(i.productId).replace(/[^a-zA-Z0-9-_]/g, '').substring(0, 100),
    qty:       Math.max(1, Math.min(100, Math.floor(Number(i.qty)))),
  };
};
```

---

## robots.txt

```
# public/robots.txt
User-agent: *
Disallow: /admin/
Disallow: /api/
Disallow: /studio/
Allow: /
Sitemap: https://setorshub.com/sitemap.xml
```

---

## Security Contact

```
# public/.well-known/security.txt
Contact: security@stacklab.dev
Expires: 2027-04-01T00:00:00.000Z
Preferred-Languages: en
```

---

## Pre-Launch Security Checklist

```
□ Security headers in next.config.ts
□ Admin route protected by middleware — tested manually
□ ADMIN_EMAIL and NEXTAUTH_SECRET set in Vercel
□ DATABASE_URL has no NEXT_PUBLIC_ prefix
□ PAYSTACK_SECRET_KEY has no NEXT_PUBLIC_ prefix
□ Webhook signature verified with timingSafeEqual
□ Duplicate webhook does not create duplicate order — tested
□ /checkout/success does not create orders — tested
□ Price recalculated server-side — tested (tamper price in browser)
□ Rate limiting on /api/* routes
□ dangerouslySetInnerHTML ESLint rule enabled
□ Sanity image uploads restricted to JPEG/PNG/WebP
□ Sanity CORS restricted to production domain only
□ robots.txt at /robots.txt
□ security.txt at /.well-known/security.txt
```

---

*StackLab Technology Solutions · SL-MVP-2026-SH · April 2026*
