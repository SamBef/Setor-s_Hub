import { defineField, defineType } from 'sanity';

export const siteSettings = defineType({
  name:  'siteSettings',
  title: 'Settings',
  type:  'document',
  fields: [
    defineField({ name: 'siteName',     title: 'Business Name',        type: 'string',  initialValue: "Setor's Hub" }),
    defineField({ name: 'logo',         title: 'Your Logo',            type: 'image',   options: { accept: 'image/png,image/svg+xml' } }),
    defineField({ name: 'contactEmail', title: 'Your Contact Email',   type: 'string'  }),
    defineField({
      name: 'announcementBar',    title: 'Announcement Message',  type: 'string',
      description: 'e.g. Free shipping on orders over $60. Leave blank to hide.',
    }),
    defineField({ name: 'announcementActive', title: 'Show Announcement?', type: 'boolean', initialValue: false }),
    defineField({
      name: 'footerShopLinks', title: 'Footer — Shop Links', type: 'array',
      description: 'The links that appear under "Shop" in the footer. Add, remove, or reorder them here.',
      of: [{
        type: 'object',
        fields: [
          { name: 'label', title: 'Link Text',  type: 'string' },
          { name: 'href',  title: 'URL or Path (e.g. /products?cat=smoked)', type: 'string' },
        ],
        preview: {
          select: { title: 'label', subtitle: 'href' },
        },
      }],
      initialValue: [
        { label: 'Smoked Fish',   href: '/products?cat=smoked'   },
        { label: 'Dried Fish',    href: '/products?cat=dried'    },
        { label: 'Powdered Fish', href: '/products?cat=powdered' },
      ],
    }),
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
