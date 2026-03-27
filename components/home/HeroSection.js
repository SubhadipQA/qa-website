import { urlFor } from '@/sanity/lib/sanity'
import Image from 'next/image'
import Link from 'next/link'

export default function HeroSection({ hero }) {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden">
      
      {/* Background Image with overlay */}
      {hero?.heroImage && (
        <Image
          src={urlFor(hero.heroImage).width(1600).url()}
          alt={hero?.heroTitle || 'Hero Image'}
          fill
          style={{ objectFit: 'cover' }}
          priority
          className="z-0"
        />
      )}

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60 z-10" />

      {/* Content */}
      <div className="relative z-20 max-w-4xl mx-auto px-6 text-center text-white">
        
        {/* Tag */}
        <span className="inline-block text-sm font-medium tracking-widest uppercase text-orange-400 mb-4">
          Digital Agency
        </span>

        {/* Heading */}
        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
          {hero?.heroTitle}
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10">
          {hero?.heroSubtitle}
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {hero?.heroCTA && (
            <Link
              href="/contact"
              className="px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-full transition-all duration-300"
            >
              {hero.heroCTA}
            </Link>
          )}
          <Link
            href="/portfolio"
            className="px-8 py-4 border border-white text-white hover:bg-white hover:text-black font-semibold rounded-full transition-all duration-300"
          >
            View Our Work
          </Link>
        </div>

      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-white rounded-full" />
        </div>
      </div>

    </section>
  )
}


