import { defineField, defineType } from 'sanity';

export const legalPage = defineType({
  name:  'legalPage',
  title: 'Legal Pages',
  type:  'document',
  fields: [
    defineField({
      name: 'title', title: 'Page Title', type: 'string',
      validation: r => r.required(),
    }),
    defineField({
      name: 'lastUpdated', title: 'Last Updated', type: 'date',
      description: 'Shown at the top of the page so customers know how current this is.',
    }),
    defineField({
      name: 'body', title: 'Page Content', type: 'array',
      description: 'Write your full policy here. Use headings to separate sections.',
      of: [
        {
          type: 'block',
          styles: [
            { title: 'Normal',     value: 'normal' },
            { title: 'Heading',    value: 'h2'     },
            { title: 'Sub-heading',value: 'h3'     },
          ],
          marks: {
            decorators: [
              { title: 'Bold',      value: 'strong' },
              { title: 'Italic',    value: 'em'     },
              { title: 'Underline', value: 'underline' },
            ],
          },
        },
      ],
      validation: r => r.required(),
    }),
  ],
  preview: { select: { title: 'title' } },
});
