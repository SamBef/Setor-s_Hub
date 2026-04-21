import { defineField, defineType } from 'sanity';

export const fishermanStory = defineType({
  name:  'fishermanStory',
  title: 'My Fishermen',
  type:  'document',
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
      description: 'Write 1–2 sentences in their voice. Keep it real and honest.',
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
