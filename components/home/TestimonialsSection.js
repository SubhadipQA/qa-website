import Image from 'next/image'
import { urlFor } from '@/sanity/lib/sanity'

export default function TestimonialsSection({ testimonials }) {
  if (!testimonials?.length) return null

  return (
    <section className="py-24 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium tracking-widest uppercase text-orange-500">
            Client Love
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
            What They Say
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="p-8 bg-white/5 border border-white/10 rounded-2xl hover:border-orange-500/50 transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(item.rating || 5)].map((_, i) => (
                  <span key={i} className="text-orange-400 text-lg">★</span>
                ))}
              </div>

              {/* Message */}
              <p className="text-gray-300 leading-relaxed mb-8">
                "{item.message}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                {item.image && (
                  <div className="relative w-12 h-12 rounded-full overflow-hidden">
                    <Image
                      src={urlFor(item.image).width(100).url()}
                      alt={item.name}
                      fill
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                )}
                <div>
                  <p className="text-white font-semibold">{item.name}</p>
                  <p className="text-gray-400 text-sm">
                    {item.role} — {item.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}