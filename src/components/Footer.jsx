'use client';

import Link from 'next/link';
import { HiOutlinePhone, HiOutlineMapPin, HiOutlineClock, HiOutlineEnvelope } from 'react-icons/hi2';

export default function Footer() {
  return (
    <footer className="bg-[#2C3E50] text-gray-400 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        {/* Top Brand Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">The Sun Imperial</h2>
          <p className="text-xl text-gray-300 mb-6">Nikol's Premier Apartment Building</p>
          <div className="w-24 h-1 bg-gradient-to-r from-[#D4AF37] to-[#F39C12] mx-auto"></div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* About Column */}
          <div className="lg:col-span-1">
            <h3 className="text-white font-semibold text-lg mb-4">About The Sun Imperial</h3>
            <div className="w-8 h-0.5 bg-[#D4AF37] mb-6"></div>
            <p className="text-gray-400 leading-relaxed mb-6">
              Recognized as one of the best apartment buildings in Nikol, offering premium residential living with modern amenities and strategic location advantages.
            </p>
            <div className="space-y-2">
              <div className="flex items-center text-sm">
                <span className="text-[#D4AF37] font-semibold">4.3★</span>
                <span className="ml-2">Resident Rating</span>
              </div>
              <div className="text-sm">
                <span className="text-[#D4AF37] font-semibold">Prime Location</span>
                <span className="ml-2">Near Kanba Hospital</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
            <div className="w-8 h-0.5 bg-[#D4AF37] mb-6"></div>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-gray-400 hover:text-[#D4AF37] transition-colors duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/apartments" className="text-gray-400 hover:text-[#D4AF37] transition-colors duration-300">
                  Apartments
                </Link>
              </li>
              <li>
                <Link href="/amenities" className="text-gray-400 hover:text-[#D4AF37] transition-colors duration-300">
                  Amenities
                </Link>
              </li>
              <li>
                <Link href="/location" className="text-gray-400 hover:text-[#D4AF37] transition-colors duration-300">
                  Location
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-gray-400 hover:text-[#D4AF37] transition-colors duration-300">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-[#D4AF37] transition-colors duration-300">
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Services</h3>
            <div className="w-8 h-0.5 bg-[#D4AF37] mb-6"></div>
            <ul className="space-y-3">
              <li className="text-gray-400">Premium Apartments</li>
              <li className="text-gray-400">Virtual Tours</li>
              <li className="text-gray-400">Investment Calculator</li>
              <li className="text-gray-400">Property Management</li>
              <li className="text-gray-400">Amenity Booking</li>
              <li className="text-gray-400">Private Viewings</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Contact Info</h3>
            <div className="w-8 h-0.5 bg-[#D4AF37] mb-6"></div>
            <div className="space-y-4">
              <div className="flex items-start">
                <HiOutlineMapPin className="w-5 h-5 text-[#D4AF37] mt-1 flex-shrink-0" />
                <div className="ml-3">
                  <p className="text-gray-400 leading-relaxed">
                    Kanba Hospital, Nikol,<br />
                    Ahmedabad, Gujarat 380049
                  </p>
                </div>
              </div>
              
              <div className="flex items-center">
                <HiOutlineEnvelope className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                <span className="ml-3 text-gray-400">Contact us for inquiries</span>
              </div>
              
              <div className="flex items-center">
                <HiOutlineClock className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                <span className="ml-3 text-gray-400">Available for viewing</span>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="bg-gradient-to-r from-[#D4AF37] to-[#F39C12] rounded-2xl p-8 mb-12 text-center">
          <h3 className="text-2xl lg:text-3xl font-bold text-black mb-4">Ready to Experience Premium Living?</h3>
          <p className="text-black/80 mb-6 text-lg">Schedule your private tour of Nikol's best apartment building today</p>
          <Link 
            href="/contact"
            className="inline-flex items-center bg-black text-white px-8 py-4 rounded-xl font-semibold hover:bg-gray-800 transition-colors duration-300 shadow-lg"
          >
            <HiOutlinePhone className="w-5 h-5 mr-2" />
            Schedule Property Visit
          </Link>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm mb-4 sm:mb-0">
              © 2024 The Sun Imperial. All rights reserved.
            </p>
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-gray-400 hover:text-[#D4AF37] transition-colors duration-300 text-sm font-medium"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}