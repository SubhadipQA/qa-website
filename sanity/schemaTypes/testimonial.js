export default {
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',

  fields: [
    {
      name: 'name',
      title: 'Client Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'company',
      title: 'Company / Organization',
      type: 'string',
    },
    {
      name: 'role',
      title: 'Client Role',
      type: 'string',
      description: 'e.g. CEO, Manager',
    },
    {
      name: 'image',
      title: 'Client Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'message',
      title: 'Testimonial Message',
      type: 'text',
      rows: 5,
      validation: (Rule) => Rule.required().max(500),
    },
    {
      name: 'rating',
      title: 'Rating',
      type: 'number',
      description: 'Rating out of 5',
      validation: (Rule) => Rule.min(1).max(5),
    },
    {
      name: 'featured',
      title: 'Featured Testimonial',
      type: 'boolean',
      initialValue: false,
    },
    {
      name: 'publishedAt',
      title: 'Published At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    },
  ],

  preview: {
    select: {
      title: 'name',
      subtitle: 'company',
      media: 'image',
    },
  },
};