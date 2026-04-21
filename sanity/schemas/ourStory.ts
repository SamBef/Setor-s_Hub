import { defineField, defineType } from 'sanity';

export const ourStory = defineType({
  name:  'ourStory',
  title: 'Our Story',
  type:  'document',
  fields: [
    defineField({
      name: 'headline', title: 'Page Headline', type: 'string',
      description: 'The main heading on the Our Story page.',
      initialValue: 'Our Story',
      validation: r => r.required(),
    }),
    defineField({
      name: 'tagline', title: 'Tagline (small text above headline)', type: 'string',
      description: 'A short line that appears above the main heading.',
      initialValue: 'The Woman Behind the Fish',
    }),
    defineField({
      name: 'intro', title: 'Opening Paragraph', type: 'text', rows: 4,
      description: 'The first paragraph visitors read — make it personal and compelling.',
      validation: r => r.required(),
    }),
    defineField({
      name: 'clientImage', title: "Setor's Portrait", type: 'image',
      description: 'A clear photo of Setor — portrait orientation works best.',
      options: { hotspot: true, accept: 'image/jpeg,image/png,image/webp' },
      validation: r => r.required(),
    }),
    defineField({
      name: 'storyBody', title: 'Full Story', type: 'array',
      description: 'The full story — write as many paragraphs as you like.',
      of: [
        {
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'Heading', value: 'h2' },
          ],
          marks: {
            decorators: [
              { title: 'Bold',   value: 'strong' },
              { title: 'Italic', value: 'em'     },
            ],
          },
        },
      ],
    }),
    defineField({
      name: 'galleryImages', title: 'Gallery Photos (at work)', type: 'array',
      description: 'Photos of Setor at work — smoking fish, preparing orders, at the market, etc. Add as many as you like.',
      of: [
        {
          type: 'image',
          options: { hotspot: true, accept: 'image/jpeg,image/png,image/webp' },
          fields: [
            defineField({
              name: 'caption', title: 'Caption (optional)', type: 'string',
              description: 'A short description of what is happening in this photo.',
            }),
          ],
        },
      ],
      validation: r => r.max(12),
    }),
    defineField({
      name: 'closingQuote', title: 'Closing Quote (optional)', type: 'string',
      description: "A memorable line from Setor to close the page — displayed as a large pull-quote.",
    }),
  ],
  preview: {
    select: { title: 'headline', media: 'clientImage' },
    prepare(selection) {
      const { title, media } = selection as { title: string; media: string };
      return { title: title ?? 'Our Story', media };
    },
  },
});
