// components/Navbar.js - Client Component
"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import { urlFor } from '@/sanity/lib/sanity'

export default function Navbar({ logo, navigation }) {
  const pathname = usePathname()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          {logo && (
            <Image
              src={urlFor(logo).width(40).url()}
              alt="Site Logo"
              width={40}
              height={40}
              className="object-contain"
            />
          )}
          <span className="text-lg font-bold">{logo ? '' : 'MySite'}</span>
        </Link>

        {/* Nav Links */}
        <ul className="hidden md:flex items-center gap-8">
          {navigation?.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`text-sm font-medium transition-colors duration-200
                  ${pathname === item.href 
                    ? 'text-orange-500' 
                    : 'text-gray-600 hover:text-black'
                  }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <Link
          href="/contact"
          className="hidden md:block px-5 py-2.5 bg-black text-white text-sm font-medium rounded-full hover:bg-orange-500 transition-colors duration-300"
        >
          Get In Touch
        </Link>

      </div>
    </nav>
  )
}