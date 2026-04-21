import { defineField, defineType } from 'sanity';

export const product = defineType({
  name:  'product',
  title: 'My Products',
  type:  'document',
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
          { title: '☀️ Dried Fish',   value: 'dried'    },
          { title: '🧂 Powdered Fish', value: 'powdered' },
        ],
        layout: 'radio',
      },
      validation: r => r.required(),
    }),
    defineField({
      name: 'description', title: 'Product Description', type: 'text', rows: 4,
      description: 'Tell customers what makes this product special.',
    }),
    defineField({
      name: 'images', title: 'Product Photos', type: 'array',
      description: 'Drag and drop your photos. The first photo is the main one shown.',
      of: [{ type: 'image', options: { accept: 'image/jpeg,image/png,image/webp', hotspot: true } }],
      validation: r => r.required().min(1).error('At least one photo is required.'),
    }),
    defineField({
      name: 'basePrice', title: 'Price (USD $)', type: 'number',
      description: 'Enter price in US Dollars only — all currencies convert automatically.',
      validation: r => r.required().positive(),
    }),
    defineField({
      name: 'inStock', title: 'In Stock?', type: 'boolean',
      description: 'Turn OFF when this product is sold out.',
      initialValue: true,
    }),
    defineField({
      name: 'isFeatured', title: 'Show on Homepage?', type: 'boolean',
      description: 'Turn ON to feature this product on your homepage.',
      initialValue: false,
    }),
    defineField({
      name: 'origin', title: 'Where is this fish from?', type: 'reference',
      description: 'Choose the fishing location.',
      to: [{ type: 'origin' }],
    }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'category', media: 'images.0' },
    prepare(selection) {
      const { title, subtitle, media } = selection as { title: string; subtitle: string; media: string };
      const icons: Record<string, string> = { smoked: '🔥', dried: '☀️', powdered: '🧂' };
      return { title, subtitle: `${icons[subtitle] ?? ''} ${subtitle ?? ''}`, media };
    },
  },
});
