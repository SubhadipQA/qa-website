import { client } from '@/sanity/lib/sanity'
import { blogListQuery } from '@/sanity/lib/queries'
import BlogList from '@/components/blog/BlogList'

export const revalidate = 60 // Incremental Static Regeneration (ISR) - revalidate every 60 seconds

export default async function BlogPage() {
  const posts = await client.fetch(blogListQuery)

  return (
    <main className="pt-16">
      <BlogList posts={posts} />
    </main>
  )
}