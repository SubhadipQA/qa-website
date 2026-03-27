export default {
  name: 'blogPost',
  title: 'Blog Post',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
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
      title: 'Excerpt',
      type: 'text',
      description: 'Short description of the blog post',
      validation: (Rule) => Rule.required().max(200),
    },
    {
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      options: {
        hotspot: true, // allows focus area selection
      },
    },
    {
      name: 'content',
      title: 'Content',
      type: 'array',
      of: [{ type: 'block' }], // rich text
      validation: (Rule) => Rule.required(),
    },
    {
        name: 'category',
        title: 'Category',
        type: 'string',
        options: {
            list: [
            { title: 'Web Development', value: 'web-development' },
            { title: 'Mobile Apps', value: 'mobile-apps' },
            { title: 'UI/UX Design', value: 'ui-ux-design' },
            { title: 'Branding', value: 'branding' },
            { title: 'Company News', value: 'company-news' },
            ]
        },
        validation: (Rule) => Rule.required(),
    },
    {
      name: 'publishedAt',
      title: 'Published At',
      type: 'datetime',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'seo',
      title: 'SEO',
      type: 'object',
      fields: [
        { name: 'title', title: 'SEO Title', type: 'string' },
        { name: 'description', title: 'SEO Description', type: 'text' },
        { name: 'ogImage', title: 'OG Image', type: 'image', description: 'Image shown when shared on social media',
            options: {
                hotspot: true
            }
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