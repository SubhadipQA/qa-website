export default {
  name: 'portfolio',
  title: 'Portfolio',
  type: 'document',

  fields: [
    {
      name: 'title',
      title: 'Project Title',
      type: 'string',
      validation: (Rule) => Rule.required().max(100),
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'excerpt',
      title: 'Short Description',
      type: 'text',
      validation: (Rule) => Rule.max(200),
    },
    {
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'gallery',
      title: 'Project Gallery',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
        },
      ],
    },
    {
      name: 'content',
      title: 'Project Details',
      type: 'array',
      of: [{ type: 'block' }],
    },
    {
        name: 'category',
        title: 'Category',
        type: 'string',
        options: {
            list: [
            { title: 'Web Development', value: 'web-development' },
            { title: 'Mobile App', value: 'mobile-app' },
            { title: 'UI/UX Design', value: 'ui-ux-design' },
            { title: 'Branding', value: 'branding' },
            ]
        },
        validation: (Rule) => Rule.required(),
    },
    {
      name: 'technologies',
      title: 'Technologies Used',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'e.g. Next.js, React Native, Node.js',
    },
    {
      name: 'projectUrl',
      title: 'Project URL',
      type: 'url',
    },
    {
      name: 'featured',
      title: 'Featured Project',
      type: 'boolean',
      initialValue: false,
    },
    {
      name: 'publishedAt',
      title: 'Published At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    },
    {
      name: 'seo',
      title: 'SEO',
      type: 'object',
      fields: [
        {
          name: 'title',
          title: 'SEO Title',
          type: 'string',
        },
        {
          name: 'description',
          title: 'SEO Description',
          type: 'text',
        },
        {
          name: 'image',
          title: 'SEO Image',
          type: 'image',
        },
      ],
    },
  ],

  preview: {
    select: {
      title: 'title',
      subtitle: 'category',
      media: 'coverImage',
    },
  },
};