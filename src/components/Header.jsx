'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HiOutlinePhone, HiOutlineBars3, HiOutlineXMark } from 'react-icons/hi2';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navigation = [
    { label: 'Home', href: '/' },
    { label: 'Apartments', href: '/apartments' },
    { label: 'Amenities', href: '/amenities' },
    { label: 'Location', href: '/location' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' }
  ];

  const isActive = (href) => pathname === href;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#2C3E50] shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <div className="flex items-center">
              <div className="text-white font-bold text-xl lg:text-2xl">
                The Sun Imperial
                <div className="text-[#D4AF37] text-xs lg:text-sm font-normal -mt-1">
                  Premier Apartments Nikol
                </div>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                  isActive(item.href)
                    ? 'bg-[#D4AF37] text-black'
                    : 'text-white hover:text-[#D4AF37] hover:bg-white/10'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="tel:+919876543210"
              className="flex items-center space-x-2 text-white hover:text-[#D4AF37] transition-colors duration-300"
            >
              <HiOutlinePhone className="h-5 w-5" />
              <span className="font-medium">+91 98765 43210</span>
            </a>
            <Link
              href="/contact"
              className="bg-[#D4AF37] text-black px-6 py-2 rounded-lg font-semibold hover:bg-[#F39C12] hover:scale-105 transition-all duration-300"
            >
              Schedule Visit
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-md text-white hover:bg-white/10 transition-colors duration-300"
          >
            {mobileMenuOpen ? (
              <HiOutlineXMark className="h-6 w-6" />
            ) : (
              <HiOutlineBars3 className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 right-0 bg-[#2C3E50] border-t border-white/10 transform transition-all duration-300 ${
          mobileMenuOpen
            ? 'translate-y-0 opacity-100 visible'
            : '-translate-y-4 opacity-0 invisible'
        }`}
      >
        <div className="px-4 py-6 space-y-4">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                isActive(item.href)
                  ? 'bg-[#D4AF37] text-black'
                  : 'text-white hover:text-[#D4AF37] hover:bg-white/10'
              }`}
            >
              {item.label}
            </Link>
          ))}
          
          <div className="pt-4 border-t border-white/20 space-y-3">
            <a
              href="tel:+919876543210"
              className="flex items-center space-x-3 text-white hover:text-[#D4AF37] transition-colors duration-300 px-4 py-2"
            >
              <HiOutlinePhone className="h-5 w-5" />
              <span className="font-medium">+91 98765 43210</span>
            </a>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block bg-[#D4AF37] text-black px-6 py-3 rounded-lg font-semibold text-center hover:bg-[#F39C12] transition-all duration-300 mx-4"
            >
              Schedule Visit
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}