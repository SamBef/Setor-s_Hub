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
