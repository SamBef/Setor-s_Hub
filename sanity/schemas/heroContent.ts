import { defineField, defineType } from 'sanity';

export const heroContent = defineType({
  name:  'heroContent',
  title: 'My Homepage',
  type:  'document',
  fields: [
    defineField({
      name: 'tagline', title: 'Small Text (above headline)', type: 'string',
      description: 'The small line above your main headline.',
      initialValue: "From Ghana's Coastline to Your Table",
    }),
    defineField({
      name: 'headline', title: 'Main Headline', type: 'string',
      description: 'The big text visitors see first.',
      validation: r => r.required(),
    }),
    defineField({
      name: 'subheadline', title: 'Sub-headline', type: 'text', rows: 2,
      description: 'The smaller text below your headline.',
    }),
    defineField({
      name: 'ctaText', title: 'Button Text', type: 'string',
      description: 'What the main button says.',
      initialValue: 'Shop the Collection',
    }),
    defineField({
      name: 'backgroundImage', title: 'Hero Background Photo', type: 'image',
      description: 'The ocean/coastal photo behind everything. Use a wide landscape photo.',
      options: { accept: 'image/jpeg,image/png', hotspot: false },
    }),
  ],
  preview: {
    select: { title: 'headline' },
  },
});
