import Link from 'next/link'

export default function Footer({ settings }) {
  return (
    <footer className="bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">
              {settings?.siteTitle || 'QA'}
            </h3>
            <p className="text-gray-400 max-w-sm leading-relaxed">
              {settings?.siteDescription}
            </p>
            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              {settings?.socialLinks?.linkedin && (
                <a href={settings.socialLinks.linkedin} target="_blank" className="text-gray-400 hover:text-white transition-colors">
                  LinkedIn
                </a>
              )}
              {settings?.socialLinks?.facebook && (
                <a href={settings.socialLinks.facebook} target="_blank" className="text-gray-400 hover:text-white transition-colors">
                  Facebook
                </a>
              )}
              {settings?.socialLinks?.twitter && (
                <a href={settings.socialLinks.twitter} target="_blank" className="text-gray-400 hover:text-white transition-colors">
                  Twitter
                </a>
              )}
              {settings?.socialLinks?.instagram && (
                <a href={settings.socialLinks.instagram} target="_blank" className="text-gray-400 hover:text-white transition-colors">
                  Instagram
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {settings?.navigation?.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-6">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-gray-400">
              {settings?.contact?.email && (
                <li>
                  <a href={`mailto:${settings.contact.email}`} className="hover:text-white transition-colors">
                    {settings.contact.email}
                  </a>
                </li>
              )}
              {settings?.contact?.phone && (
                <li>{settings.contact.phone}</li>
              )}
              {settings?.contact?.address && (
                <li className="leading-relaxed">{settings.contact.address}</li>
              )}
            </ul>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 text-center text-gray-500 text-sm">
          {settings?.footerText || `© ${new Date().getFullYear()} QA. All rights reserved.`}
        </div>

      </div>
    </footer>
  )
}