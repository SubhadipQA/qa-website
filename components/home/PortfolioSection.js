import Link from 'next/link'
import Image from 'next/image'
import { urlFor } from '@/sanity/lib/sanity'

export default function PortfolioSection({ portfolio }) {
  if (!portfolio?.length) return null

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="flex items-end justify-between mb-16">
          <div>
            <span className="text-sm font-medium tracking-widest uppercase text-orange-500">
              Our Work
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-black mt-3">
              Featured Projects
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="hidden md:block px-6 py-3 border border-black text-black text-sm font-medium rounded-full hover:bg-black hover:text-white transition-all duration-300"
          >
            View All Work
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {portfolio.map((item) => (
            <Link
              href={`/portfolio/${item.slug.current}`}
              key={item.slug.current}
              className="group relative overflow-hidden rounded-2xl aspect-[4/3] bg-gray-100"
            >
              {item.coverImage && (
                <Image
                  src={urlFor(item.coverImage).width(800).url()}
                  alt={item.title}
                  fill
                  style={{ objectFit: 'cover' }}
                  className="group-hover:scale-105 transition-transform duration-500"
                />
              )}

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-all duration-300" />

              {/* Content on hover */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <span className="text-orange-400 text-xs font-medium uppercase tracking-widest mb-2">
                  {item.category}
                </span>
                <h3 className="text-white text-xl font-bold">
                  {item.title}
                </h3>
                <p className="text-gray-300 text-sm mt-2 line-clamp-2">
                  {item.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Mobile view all button */}
        <div className="mt-10 text-center md:hidden">
          <Link
            href="/portfolio"
            className="px-6 py-3 border border-black text-black text-sm font-medium rounded-full hover:bg-black hover:text-white transition-all duration-300"
          >
            View All Work
          </Link>
        </div>

      </div>
    </section>
  )
}