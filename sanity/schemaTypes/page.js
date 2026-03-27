export default {
  name: 'pageSettings',
  title: 'Page Settings',
  type: 'document',

  fields: [
    // inside siteSettings fields array
    {
        name: 'homePage',
        title: 'Home Page',
        type: 'object',
        fields: [
            { name: 'heroTitle', title: 'Hero Title', type: 'string' },
            { name: 'heroSubtitle', title: 'Hero Subtitle', type: 'text' },
            { name: 'heroImage', title: 'Hero Image', type: 'image' },
            { name: 'heroCTA', title: 'CTA Button Text', type: 'string' },
        ]
    },
    {
        name: 'aboutPage',
        title: 'About Page',
        type: 'object',
        fields: [
            { name: 'title', title: 'Title', type: 'string' },
            { name: 'description', title: 'Description', type: 'text' },
            { name: 'mission', title: 'Mission Statement', type: 'text' },
            { name: 'vision', title: 'Vision Statement', type: 'text' },
            { name: 'coverImage', title: 'Cover Image', type: 'image' },
        ]
        },
    {
        name: 'contactPage',
        title: 'Contact Page',
        type: 'object',
        fields: [
            { name: 'title', title: 'Title', type: 'string' },
            { name: 'description', title: 'Description', type: 'text' },
            { name: 'mapUrl', title: 'Google Map Embed URL', type: 'url' },
        ]
    },
    ],
    preview: {
        prepare() {
        return {
            title: 'Page Settings',
        };
        },
    },
}   
