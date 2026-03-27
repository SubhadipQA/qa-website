export default {
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',

  // Only allow ONE document
  __experimental_actions: ['update', 'publish'], 

  fields: [
    // 🌐 Basic Info
    {
      name: 'siteTitle',
      title: 'Site Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'siteDescription',
      title: 'Site Description',
      type: 'text',
      rows: 3,
    },
    {
      name: 'logo',
      title: 'Logo',
      type: 'image',
    },
    {
      name: 'favicon',
      title: 'Favicon',
      type: 'image',
    },

    // 🔗 Navigation
    {
      name: 'navigation',
      title: 'Navigation Menu',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'label',
              title: 'Label',
              type: 'string',
            },
            {
              name: 'href',
              title: 'Link URL',
              type: 'string',
              description: 'e.g. /blog, /works',
            },
          ],
        },
      ],
    },

    // 📱 Social Links
    {
      name: 'socialLinks',
      title: 'Social Links',
      type: 'object',
      fields: [
        { name: 'linkedin', title: 'LinkedIn', type: 'url' },
        { name: 'twitter', title: 'Twitter', type: 'url' },
        { name: 'instagram', title: 'Instagram', type: 'url' },
        { name: 'facebook', title: 'Facebook', type: 'url' },
      ],
    },

    // 📩 Contact Info
    {
      name: 'contact',
      title: 'Contact Information',
      type: 'object',
      fields: [
        { name: 'email', title: 'Email', type: 'string' },
        { name: 'phone', title: 'Phone', type: 'string' },
        { name: 'address', title: 'Address', type: 'text' },
      ],
    },

    // 📥 App Download Links (important for your project)
    {
      name: 'appLinks',
      title: 'Mobile App Links',
      type: 'object',
      fields: [
        { name: 'android', title: 'Android App Link', type: 'url' },
        { name: 'ios', title: 'iOS App Link', type: 'url' },
      ],
    },

    // 🧾 Footer
    {
      name: 'footerText',
      title: 'Footer Text',
      type: 'string',
      description: 'e.g. © 2026 Your Company. All rights reserved.',
    },

    // 🔍 Default SEO (global fallback)
    {
      name: 'defaultSEO',
      title: 'Default SEO',
      type: 'object',
      fields: [
        { name: 'title', title: 'Default Title', type: 'string' },
        { name: 'description', title: 'Default Description', type: 'text' },
        { name: 'image', title: 'Default OG Image', type: 'image' },
      ],
    },
  ],

  preview: {
    prepare() {
      return {
        title: 'Site Settings',
      };
    },
  },
};