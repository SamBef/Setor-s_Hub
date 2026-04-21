# CMS SCHEMA
## Sanity Content Types — Setor's Hub MVP

---

## Overview

Sanity holds all content the client manages. The Studio is configured with a **custom interface** — plain English labels, simplified sidebar, all developer-facing fields hidden.

**What the client sees:**
```
📦 My Products
👨‍🎣 My Fishermen
📍 My Locations
🏠 My Homepage
⚙️  Settings
```

Nothing else. No raw schema. No technical jargon.

---

## Content Types

| Schema | Studio Label | Displayed On |
|---|---|---|
| `product` | My Products | Products page · Product detail |
| `fishermanStory` | My Fishermen | Homepage only |
| `origin` | My Locations | Product cards (subtle tag) |
| `heroContent` | My Homepage | Homepage hero |
| `siteSettings` | Settings | Nav · Footer · Announcement |

> `category` is NOT a separate document type. It is a fixed radio dropdown inside the product schema.

---

## Schemas

### product.ts

```typescript
import { defineField, defineType } from 'sanity';

export const product = defineType({
  name:  'product',
  title: 'My Products',
  type:  'document',
  // What shows where:
  // Product card   → name, category, price, image, inStock
  // Product detail → name, description, images, price — CLEAN, nothing else
  // Homepage       → featured products (isFeatured toggle)
  fields: [
    defineField({
      name: 'name', title: 'Product Name', type: 'string',
      description: 'e.g. Premium Smoked Tilapia',
      validation: r => r.required(),
    }),
    defineField({
      name: 'slug', title: 'Page Link (auto-generated)', type: 'slug',
      options: { source: 'name' },
      validation: r => r.required(),
    }),
    defineField({
      name: 'category', title: 'Product Type', type: 'string',
      description: 'What type of fish product is this?',
      options: {
        list: [
          { title: '🔥 Smoked Fish',  value: 'smoked'   },
          { title: '☀️  Dried Fish',   value: 'dried'    },
          { title: '🧂 Powdered Fish', value: 'powdered' },
        ],
        layout: 'radio',
      },
      validation: r => r.required(),
    }),
    defineField({
      name: 'description', title: 'Product Description', type: 'text', rows: 4,
      description: 'Tell customers what makes this product special',
    }),
    defineField({
      name: 'images', title: 'Product Photos', type: 'array',
      description: 'Drag and drop your photos. First photo is the main one.',
      of: [{ type: 'image', options: { accept: 'image/jpeg,image/png,image/webp', hotspot: true } }],
      validation: r => r.required().min(1).error('At least one photo is required'),
    }),
    defineField({
      name: 'basePrice', title: 'Price (USD $)', type: 'number',
      description: 'Enter price in US Dollars — all currencies convert automatically.',
      validation: r => r.required().positive(),
    }),
    defineField({
      name: 'inStock', title: 'In Stock?', type: 'boolean',
      description: 'Turn OFF when this product is sold out',
      initialValue: true,
    }),
    defineField({
      name: 'isFeatured', title: 'Show on Homepage?', type: 'boolean',
      description: 'Turn ON to feature this product on your homepage',
      initialValue: false,
    }),
    defineField({
      name: 'origin', title: 'Where is this fish from?', type: 'reference',
      description: 'Choose the fishing location — shows a subtle tag on the product card',
      to: [{ type: 'origin' }],
    }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'category', media: 'images.0' },
    prepare({ title, subtitle, media }) {
      const icons: Record<string, string> = { smoked: '🔥', dried: '☀️', powdered: '🧂' };
      return { title, subtitle: `${icons[subtitle] ?? ''} ${subtitle ?? ''}`, media };
    },
  },
});
```

---

### fishermanStory.ts

```typescript
import { defineField, defineType } from 'sanity';

export const fishermanStory = defineType({
  name:  'fishermanStory',
  title: 'My Fishermen',
  type:  'document',
  // Fisherman stories appear on the homepage only — not on product pages
  fields: [
    defineField({
      name: 'name', title: "Fisherman's Name", type: 'string',
      validation: r => r.required(),
    }),
    defineField({
      name: 'location', title: 'Where do they fish?', type: 'string',
      description: 'e.g. Cape Coast, Central Region',
      validation: r => r.required(),
    }),
    defineField({
      name: 'portrait', title: 'Photo of the Fisherman', type: 'image',
      options: { accept: 'image/jpeg,image/png,image/webp', hotspot: true },
      validation: r => r.required(),
    }),
    defineField({
      name: 'quote', title: 'Their Story', type: 'text', rows: 4,
      description: 'Write 1–2 sentences in their voice. Keep it real.',
      validation: r => r.required().max(300),
    }),
    defineField({
      name: 'yearsActive', title: 'Years of Fishing', type: 'number',
      description: 'How many years have they been fishing?',
      validation: r => r.positive().integer(),
    }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'location', media: 'portrait' },
  },
});
```

---

### origin.ts

```typescript
import { defineField, defineType } from 'sanity';

export const origin = defineType({
  name:  'origin',
  title: 'My Locations',
  type:  'document',
  fields: [
    defineField({
      name: 'name', title: 'Location Name', type: 'string',
      description: 'e.g. Cape Coast',
      validation: r => r.required(),
    }),
    defineField({
      name: 'region', title: 'Region', type: 'string',
      description: 'e.g. Central Region',
    }),
    defineField({
      name: 'country', title: 'Country', type: 'string',
      initialValue: 'Ghana',
    }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'region' },
  },
});
```

---

### heroContent.ts

```typescript
import { defineField, defineType } from 'sanity';

export const heroContent = defineType({
  name:  'heroContent',
  title: 'My Homepage',
  type:  'document',
  // Singleton — only one document should exist
  fields: [
    defineField({
      name: 'tagline', title: 'Small Text (above headline)', type: 'string',
      description: 'The small line above your main headline',
      initialValue: "From Ghana's Coastline to Your Table",
    }),
    defineField({
      name: 'headline', title: 'Main Headline', type: 'string',
      description: 'The big text visitors see first',
      validation: r => r.required(),
    }),
    defineField({
      name: 'subheadline', title: 'Sub-headline', type: 'text', rows: 2,
      description: 'The smaller text below your headline',
    }),
    defineField({
      name: 'ctaText', title: 'Button Text', type: 'string',
      description: 'What the main button says',
      initialValue: 'Shop the Collection',
    }),
    // Parallax background — Layer 1
    defineField({
      name: 'backgroundImage', title: 'Hero Background Photo', type: 'image',
      description: 'The ocean/coastal photo behind everything. Use a wide landscape photo.',
      options: { accept: 'image/jpeg,image/png', hotspot: false },
    }),
    // Parallax mid layer — Layer 2 (optional)
    defineField({
      name: 'parallaxMidImage', title: 'Floating Middle Layer (optional)', type: 'image',
      description: 'Optional transparent PNG that floats between the background and your headline — e.g. a fish or wave cutout.',
      options: { accept: 'image/png,image/webp' },
    }),
  ],
  preview: {
    select: { title: 'headline' },
  },
});
```

---

### siteSettings.ts

```typescript
import { defineField, defineType } from 'sanity';

export const siteSettings = defineType({
  name:  'siteSettings',
  title: 'Settings',
  type:  'document',
  // Singleton — only one document should exist
  fields: [
    defineField({ name: 'siteName',           title: 'Business Name',          type: 'string',  initialValue: "Setor's Hub" }),
    defineField({ name: 'logo',               title: 'Your Logo',              type: 'image',   options: { accept: 'image/png,image/svg+xml' } }),
    defineField({ name: 'contactEmail',       title: 'Your Contact Email',     type: 'string'  }),
    defineField({ name: 'announcementBar',    title: 'Announcement Message',   type: 'string',  description: 'e.g. Free shipping on orders over $60' }),
    defineField({ name: 'announcementActive', title: 'Show Announcement?',     type: 'boolean', initialValue: false }),
    defineField({
      name: 'socialLinks', title: 'Social Media Links', type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'platform', title: 'Platform (e.g. Instagram)', type: 'string' },
          { name: 'url',      title: 'Your Link',                 type: 'url'    },
        ],
      }],
    }),
  ],
  preview: { select: { title: 'siteName' } },
});
```

---

## Custom Studio Interface

```typescript
// sanity/studio/structure.ts
import { StructureBuilder } from 'sanity/structure';

export const structure = (S: StructureBuilder) =>
  S.list()
    .title("Setor's Hub")
    .items([
      S.listItem()
        .title('📦 My Products')
        .child(S.documentTypeList('product').title('My Products')),

      S.divider(),

      S.listItem()
        .title('👨‍🎣 My Fishermen')
        .child(S.documentTypeList('fishermanStory').title('My Fishermen')),

      S.listItem()
        .title('📍 My Locations')
        .child(S.documentTypeList('origin').title('My Locations')),

      S.divider(),

      S.listItem()
        .title('🏠 My Homepage')
        .child(
          S.document()
            .schemaType('heroContent')
            .documentId('heroContent')
            .title('My Homepage')
        ),

      S.listItem()
        .title('⚙️ Settings')
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId('siteSettings')
            .title('Settings')
        ),
    ]);
```

---

## sanity.config.ts

```typescript
import { defineConfig }    from 'sanity';
import { structureTool }   from 'sanity/structure';
import { structure }       from './studio/structure';
import { product }         from './schemas/product';
import { fishermanStory }  from './schemas/fishermanStory';
import { origin }          from './schemas/origin';
import { heroContent }     from './schemas/heroContent';
import { siteSettings }    from './schemas/siteSettings';

export default defineConfig({
  name:      'setors-hub',
  title:     "Setor's Hub",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset:   process.env.NEXT_PUBLIC_SANITY_DATASET!,
  plugins: [
    structureTool({ structure }),
  ],
  schema: {
    types: [product, fishermanStory, origin, heroContent, siteSettings],
  },
});
```

---

## GROQ Query Library

```typescript
// sanity/lib/queries.ts
import { groq } from 'next-sanity';

// All products for /products page
export const ALL_PRODUCTS = groq`
  *[_type == "product"] | order(_createdAt desc) {
    _id, name, "slug": slug.current,
    category, basePrice, inStock, isFeatured,
    "image": images[0].asset->url
  }
`;

// Product detail — clean: no weight, no origin, no fisherman story
export const PRODUCT_BY_SLUG = groq`
  *[_type == "product" && slug.current == $slug][0] {
    _id, name, "slug": slug.current,
    category, description, basePrice, inStock,
    "images": images[].asset->url
  }
`;

// Featured products for homepage
export const FEATURED_PRODUCTS = groq`
  *[_type == "product" && isFeatured == true][0...6] {
    _id, name, "slug": slug.current,
    category, basePrice, inStock,
    "image": images[0].asset->url
  }
`;

// Homepage hero — both parallax layer images
export const HERO_CONTENT = groq`
  *[_type == "heroContent"][0] {
    tagline, headline, subheadline, ctaText,
    "backgroundImage": backgroundImage.asset->url,
    "parallaxMidImage": parallaxMidImage.asset->url
  }
`;

// Fisherman stories for homepage
export const FISHERMAN_STORIES = groq`
  *[_type == "fishermanStory"] | order(_createdAt asc) {
    _id, name, location, yearsActive, quote,
    "portrait": portrait.asset->url
  }
`;

// Site settings
export const SITE_SETTINGS = groq`
  *[_type == "siteSettings"][0] {
    siteName, contactEmail,
    announcementBar, announcementActive,
    "logo": logo.asset->url,
    socialLinks
  }
`;
```

---

*StackLab Technology Solutions · SL-MVP-2026-SH · April 2026*
