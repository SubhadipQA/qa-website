import Link from 'next/link'
import Image from 'next/image'
import { urlFor } from '@/sanity/lib/sanity'

export default function BlogSection({ blogs }) {
  if (!blogs?.length) return null

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="flex items-end justify-between mb-16">
          <div>
            <span className="text-sm font-medium tracking-widest uppercase text-orange-500">
              Latest Insights
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-black mt-3">
              From Our Blog
            </h2>
          </div>
          <Link
            href="/blog"
            className="hidden md:block px-6 py-3 border border-black text-black text-sm font-medium rounded-full hover:bg-black hover:text-white transition-all duration-300"
          >
            View All Posts
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((post) => (
            <Link
              href={`/blog/${post.slug.current}`}
              key={post.slug.current}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-orange-500 hover:shadow-lg transition-all duration-300"
            >
              {/* Image */}
              {post.coverImage && (
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={urlFor(post.coverImage).width(800).url()}
                    alt={post.title}
                    fill
                    style={{ objectFit: 'cover' }}
                    className="group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}

              {/* Content */}
              <div className="p-6">
                <span className="text-xs font-medium uppercase tracking-widest text-orange-500">
                  {post.category}
                </span>
                <h3 className="text-xl font-bold text-black mt-2 mb-3 group-hover:text-orange-500 transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-500 text-sm line-clamp-2">
                  {post.excerpt}
                </p>
                <div className="mt-4 text-sm text-gray-400">
                  {new Date(post.publishedAt).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  )
}