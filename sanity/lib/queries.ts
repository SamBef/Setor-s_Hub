import { groq } from 'next-sanity';

// ─── Products ─────────────────────────────────────────────────────────────────

export const ALL_PRODUCTS = groq`
  *[_type == "product"] | order(_createdAt desc) {
    _id,
    name,
    "slug": slug.current,
    category,
    basePrice,
    inStock,
    isFeatured,
    "image": images[0].asset->url
  }
`;

export const FEATURED_PRODUCTS = groq`
  *[_type == "product" && isFeatured == true][0...6] {
    _id,
    name,
    "slug": slug.current,
    category,
    basePrice,
    inStock,
    "image": images[0].asset->url
  }
`;

// Product detail — clean: no weight, no origin, no fisherman story
export const PRODUCT_BY_SLUG = groq`
  *[_type == "product" && slug.current == $slug][0] {
    _id,
    name,
    "slug": slug.current,
    category,
    description,
    basePrice,
    inStock,
    "images": images[].asset->url
  }
`;

// All slugs — for generateStaticParams
export const ALL_PRODUCT_SLUGS = groq`
  *[_type == "product"]{ "slug": slug.current }
`;

// ─── Homepage ─────────────────────────────────────────────────────────────────

export const HERO_CONTENT = groq`
  *[_type == "heroContent"][0] {
    tagline,
    headline,
    subheadline,
    ctaText,
    "backgroundImage": backgroundImage.asset->url
  }
`;

export const FISHERMAN_STORIES = groq`
  *[_type == "fishermanStory"] | order(_createdAt asc) {
    _id,
    name,
    location,
    yearsActive,
    quote,
    "portrait": portrait.asset->url
  }
`;

// ─── Our Story page ──────────────────────────────────────────────────────────

export const OUR_STORY = groq`
  *[_type == "ourStory"][0] {
    headline,
    tagline,
    intro,
    "clientImage": clientImage.asset->url,
    storyBody,
    "galleryImages": galleryImages[]{
      "url": asset->url,
      caption
    },
    closingQuote
  }
`;

// ─── Legal pages (privacy, shipping, returns) ────────────────────────────────

export const LEGAL_PAGE = groq`
  *[_type == "legalPage" && _id == $id][0] {
    title,
    lastUpdated,
    body
  }
`;

// ─── Site-wide ────────────────────────────────────────────────────────────────

export const SITE_SETTINGS = groq`
  *[_type == "siteSettings"][0] {
    siteName,
    contactEmail,
    announcementBar,
    announcementActive,
    "logo": logo.asset->url,
    footerShopLinks,
    socialLinks
  }
`;
