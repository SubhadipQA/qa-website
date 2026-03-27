import { client, urlFor } from '@/sanity/lib/sanity'
import { blogPostQuery } from '@/sanity/lib/queries'
import { PortableText } from '@portabletext/react'
import Image from 'next/image'
import { notFound } from 'next/navigation'

// SEO metadata
export async function generateMetadata({ params }) {
  const { slug } = await params
  const post = await client.fetch(blogPostQuery, { slug })
  if (!post) return {}

  return {
    title: post.seo?.title || post.title,
    description: post.seo?.description || post.excerpt,
    openGraph: {
      title: post.seo?.title || post.title,
      description: post.seo?.description || post.excerpt,
      images: post.coverImage ? [urlFor(post.coverImage).width(1200).url()] : [],
    }
  }
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params
  const post = await client.fetch(blogPostQuery, { slug })

  if (!post) notFound()

  return (
    <main className="pt-16">
      
      {/* Hero */}
      <section className="relative h-[60vh] bg-black">
        {post.coverImage && (
          <Image
            src={urlFor(post.coverImage).width(1600).url()}
            alt={post.title}
            fill
            style={{ objectFit: 'cover' }}
            className="opacity-50"
            priority
          />
        )}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white max-w-4xl px-6">
            <span className="text-orange-400 text-sm font-medium uppercase tracking-widest">
              {post.category}
            </span>
            <h1 className="text-4xl md:text-6xl font-bold mt-4 mb-6">
              {post.title}
            </h1>
            <p className="text-gray-300">
              {new Date(post.publishedAt).toLocaleDateString('en-US', {
                month: 'long', day: 'numeric', year: 'numeric'
              })}
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-6">
          <div className="prose prose-lg max-w-none">
            <PortableText value={post.content} />
          </div>
        </div>
      </section>

    </main>
  )
}