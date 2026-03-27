import Link from 'next/link'

export default function ServicesSection({ services }) {
  if (!services?.length) return null

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium tracking-widest uppercase text-orange-500">
            What We Do
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-black mt-3">
            Our Services
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            We deliver end-to-end digital solutions tailored to your business needs.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <Link
              href={`/services/${service.slug.current}`}
              key={service.slug.current}
              className="group p-8 bg-white rounded-2xl border border-gray-100 hover:border-orange-500 hover:shadow-lg transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-orange-500 transition-colors duration-300">
                <span className="text-2xl">{service.icon || '⚡'}</span>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-black mb-3">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-500 text-sm leading-relaxed">
                {service.shortDescription}
              </p>

              {/* Arrow */}
              <div className="mt-6 text-orange-500 font-medium text-sm group-hover:translate-x-2 transition-transform duration-300">
                Learn more →
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  )
}