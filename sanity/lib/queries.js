// sanity/lib/queries.js --- IGNORE ---
export const homePageQuery = `{
  "pageSettings": *[_type == "pageSettings"][0] {
    homePage {
      heroTitle,
      heroSubtitle,
      heroImage,
      heroCTA
    }
  },
    "services": *[_type == "service" && featured == true][0...4] {  
    title, slug, shortDescription, icon, image, features, order
  },
  "portfolio": *[_type == "portfolio" && featured == true][0...3] {
    title, slug, excerpt, coverImage, category
  },
  "testimonials": *[_type == "testimonial" && featured == true][0...3] {
    name, company, role, image, message, rating
  },
  "blogs": *[_type == "blogPost"] | order(publishedAt desc)[0...3] {
    title, slug, excerpt, coverImage, category, publishedAt
  }
}`

export const siteSettingsQuery = `
  *[_type == "siteSettings"][0] {
    siteTitle,
    logo,
    navigation[] {
      label,
      href
    },
    socialLinks,
    contact,
    footerText
  }
`

// Blog Queries
export const blogListQuery = `*[_type == "blogPost"] | order(publishedAt desc) {
  title,
  "slug": slug.current,
  excerpt,
  coverImage,
  category,
  publishedAt
}`

// For fetching a single blog post by slug
export const blogPostQuery = `*[_type == "blogPost" && slug.current == $slug][0] {
  title,
  "slug": slug.current,
  excerpt,
  coverImage,
  content,
  category,
  publishedAt,
  seo
}`