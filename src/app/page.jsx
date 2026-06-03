'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { 
  HiOutlinePhone, 
  HiOutlineMapPin, 
  HiOutlineStar, 
  HiOutlineCheckCircle, 
  HiOutlineArrowRight, 
  HiOutlineChevronRight, 
  HiOutlineBuildingStorefront, 
  HiOutlineShieldCheck, 
  HiOutlineUserGroup, 
  HiOutlineHeart,
  HiOutlineChevronDown,
  HiOutlineSparkles,
  HiOutlineBolt
} from 'react-icons/hi2'

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState(null)
  const [animatedStats, setAnimatedStats] = useState({ rating: 0, residents: 0, years: 0 })

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedStats({ rating: 4.3, residents: 150, years: 5 })
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  return (
    <main className="min-h-screen bg-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#2C3E50] via-[#34495e] to-[#2c3e50] overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-r from-[#D4AF37]/20 to-[#F39C12]/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-32 left-32 w-80 h-80 bg-gradient-to-r from-[#F39C12]/20 to-[#D4AF37]/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        {/* Diagonal Ray Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-32 -right-32 w-96 h-2 bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent rotate-45 animate-pulse"></div>
          <div className="absolute top-1/3 -left-32 w-96 h-2 bg-gradient-to-r from-transparent via-[#F39C12]/30 to-transparent rotate-45 animate-pulse delay-500"></div>
          <div className="absolute bottom-1/3 -right-32 w-96 h-2 bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent rotate-45 animate-pulse delay-1000"></div>
        </div>

        <div className="relative z-10 container mx-auto px-8 text-center">
          {/* Floating Trust Badges */}
          <div className="absolute -top-16 left-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl px-6 py-3 shadow-xl transform -rotate-3 hover:rotate-0 transition-all duration-500">
            <div className="flex items-center gap-2 text-white">
              <HiOutlineStar className="text-[#D4AF37] text-lg" />
              <span className="font-semibold">{animatedStats.rating}/5 Rating</span>
            </div>
          </div>

          <div className="absolute -top-8 right-16 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl px-6 py-3 shadow-xl transform rotate-2 hover:rotate-0 transition-all duration-500 delay-200">
            <div className="text-white text-sm font-medium">
              <span className="text-[#D4AF37] font-bold">Best in Nikol</span>
            </div>
          </div>

          {/* Main Headline */}
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.9] tracking-tighter mb-8">
            <span className="block">Nikol's</span>
            <span className="block bg-gradient-to-r from-[#D4AF37] to-[#F39C12] bg-clip-text text-transparent">
              Premier
            </span>
            <span className="block">Apartment Building</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto mb-12 leading-relaxed">
            Experience one of the best apartment buildings in Nikol, strategically located near Kanba Hospital in the heart of Ahmedabad.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <button className="group bg-[#D4AF37] hover:bg-[#F39C12] text-black font-bold text-lg px-8 py-4 rounded-2xl shadow-2xl transform hover:scale-105 hover:shadow-[#D4AF37]/25 transition-all duration-500">
              <span className="flex items-center gap-3">
                View Available Apartments
                <HiOutlineArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </button>
            <button className="group bg-white/10 backdrop-blur-xl border border-white/20 text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-xl hover:bg-white/20 transform hover:scale-105 transition-all duration-500">
              <span className="flex items-center gap-3">
                Schedule Property Visit
                <HiOutlinePhone className="group-hover:rotate-12 transition-transform duration-300" />
              </span>
            </button>
          </div>

          {/* Floating Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-xl hover:scale-105 transition-all duration-500">
              <div className="text-3xl font-bold text-[#D4AF37] mb-2">{animatedStats.rating}★</div>
              <div className="text-white/80 text-sm">Resident Rating</div>
            </div>
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-xl hover:scale-105 transition-all duration-500 delay-100">
              <div className="text-3xl font-bold text-[#D4AF37] mb-2">{animatedStats.residents}+</div>
              <div className="text-white/80 text-sm">Happy Residents</div>
            </div>
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-xl hover:scale-105 transition-all duration-500 delay-200">
              <div className="text-3xl font-bold text-[#D4AF37] mb-2">{animatedStats.years}+</div>
              <div className="text-white/80 text-sm">Years Excellence</div>
            </div>
          </div>
        </div>

        {/* Diagonal Bottom */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-white transform -skew-y-1 origin-bottom-left"></div>
      </section>

      {/* Trust Signals */}
      <section className="py-16 bg-white relative">
        <div className="container mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group text-center p-6 rounded-2xl hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-r from-[#D4AF37] to-[#F39C12] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <HiOutlineStar className="text-white text-2xl" />
              </div>
              <h3 className="font-bold text-[#2C3E50] mb-2">4.3/5 Star Rating</h3>
              <p className="text-gray-600 text-sm">From verified residents</p>
            </div>
            
            <div className="group text-center p-6 rounded-2xl hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 delay-100">
              <div className="w-16 h-16 bg-gradient-to-r from-[#D4AF37] to-[#F39C12] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <HiOutlineBuildingStorefront className="text-white text-2xl" />
              </div>
              <h3 className="font-bold text-[#2C3E50] mb-2">Best in Nikol</h3>
              <p className="text-gray-600 text-sm">Recognized apartment building</p>
            </div>

            <div className="group text-center p-6 rounded-2xl hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 delay-200">
              <div className="w-16 h-16 bg-gradient-to-r from-[#D4AF37] to-[#F39C12] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <HiOutlineMapPin className="text-white text-2xl" />
              </div>
              <h3 className="font-bold text-[#2C3E50] mb-2">Prime Location</h3>
              <p className="text-gray-600 text-sm">Near Kanba Hospital</p>
            </div>

            <div className="group text-center p-6 rounded-2xl hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 delay-300">
              <div className="w-16 h-16 bg-gradient-to-r from-[#D4AF37] to-[#F39C12] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <HiOutlineShieldCheck className="text-white text-2xl" />
              </div>
              <h3 className="font-bold text-[#2C3E50] mb-2">Quality Assured</h3>
              <p className="text-gray-600 text-sm">Professional management</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services - Diagonal Layout */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
        {/* Diagonal Background Element */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-bl from-[#D4AF37]/10 to-transparent transform skew-x-12"></div>
        
        <div className="container mx-auto px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-[#2C3E50] mb-6">
              Premium Living <span className="text-[#D4AF37]">Experience</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We offer premium residential apartments designed for modern living in Nikol. Our commitment to quality construction and resident satisfaction sets us apart in the Ahmedabad real estate market.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="group relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-rotate-1">
              <div className="absolute top-4 right-4 bg-[#D4AF37] text-black text-xs font-bold px-3 py-1 rounded-full">
                Most Popular
              </div>
              <div className="w-20 h-20 bg-gradient-to-r from-[#D4AF37] to-[#F39C12] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <HiOutlineBuildingStorefront className="text-white text-3xl" />
              </div>
              <h3 className="text-2xl font-bold text-[#2C3E50] mb-4">Luxury Apartments</h3>
              <p className="text-gray-600 mb-6">Spacious 2BHK and 3BHK apartments with modern amenities, premium finishes, and stunning city views.</p>
              <button className="group/btn flex items-center gap-2 text-[#D4AF37] font-semibold hover:gap-4 transition-all duration-300">
                Learn More <HiOutlineArrowRight className="group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Service 2 */}
            <div className="group relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:rotate-1 delay-100">
              <div className="w-20 h-20 bg-gradient-to-r from-[#F39C12] to-[#D4AF37] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <HiOutlineUserGroup className="text-white text-3xl" />
              </div>
              <h3 className="text-2xl font-bold text-[#2C3E50] mb-4">Community Living</h3>
              <p className="text-gray-600 mb-6">Vibrant community spaces, recreational facilities, and organized events for residents to connect and thrive.</p>
              <button className="group/btn flex items-center gap-2 text-[#D4AF37] font-semibold hover:gap-4 transition-all duration-300">
                Explore <HiOutlineArrowRight className="group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Service 3 */}
            <div className="group relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-rotate-1 delay-200">
              <div className="w-20 h-20 bg-gradient-to-r from-[#D4AF37] to-[#F39C12] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <HiOutlineShieldCheck className="text-white text-3xl" />
              </div>
              <h3 className="text-2xl font-bold text-[#2C3E50] mb-4">Property Management</h3>
              <p className="text-gray-600 mb-6">Professional maintenance, 24/7 security, and dedicated support ensuring a hassle-free living experience.</p>
              <button className="group/btn flex items-center gap-2 text-[#D4AF37] font-semibold hover:gap-4 transition-all duration-300">
                Details <HiOutlineArrowRight className="group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us - Asymmetric Layout */}
      <section className="py-24 bg-[#2C3E50] relative overflow-hidden">
        {/* Golden Hour Rays */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-1 h-full bg-gradient-to-b from-[#D4AF37]/30 to-transparent rotate-12"></div>
          <div className="absolute top-0 right-1/3 w-1 h-full bg-gradient-to-b from-[#F39C12]/30 to-transparent -rotate-12"></div>
        </div>

        <div className="container mx-auto px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Content */}
            <div className="order-2 lg:order-1">
              <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 leading-tight">
                Why <span className="text-[#D4AF37]">The Sun Imperial</span> Stands Apart
              </h2>
              
              <p className="text-xl text-white/80 mb-12 leading-relaxed">
                The Sun Imperial stands as a landmark residential development in Nikol, Ahmedabad. Built with attention to quality and resident satisfaction, we've earned recognition as one of the area's finest apartment buildings.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-[#D4AF37] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <HiOutlineCheckCircle className="text-black text-xl" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-2">Prime Healthcare Access</h3>
                    <p className="text-white/70 text-sm">Strategic location near Kanba Hospital</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-[#D4AF37] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <HiOutlineSparkles className="text-black text-xl" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-2">Quality Construction</h3>
                    <p className="text-white/70 text-sm">Premium materials and finishes</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-[#D4AF37] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <HiOutlineBolt className="text-black text-xl" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-2">Growing Community</h3>
                    <p className="text-white/70 text-sm">Part of Nikol's developing corridor</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-[#D4AF37] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <HiOutlineHeart className="text-black text-xl" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-2">Resident Satisfaction</h3>
                    <p className="text-white/70 text-sm">4.3-star rating from residents</p>
                  </div>
                </div>
              </div>

              <button className="bg-[#D4AF37] hover:bg-[#F39C12] text-black font-bold text-lg px-8 py-4 rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-500">
                Discover More Benefits
              </button>
            </div>

            {/* Image */}
            <div className="order-1 lg:order-2 relative">
              <div className="relative overflow-hidden rounded-3xl shadow-2xl transform rotate-3 hover:rotate-0 transition-all duration-700">
                <Image
                  src="/images/business-1.jpg"
                  alt="The Sun Imperial Building"
                  width={600}
                  height={700}
                  className="w-full h-auto object-cover hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#D4AF37]/20 to-transparent"></div>
              </div>
              
              {/* Floating Stats */}
              <div className="absolute -bottom-8 -left-8 bg-white rounded-2xl p-6 shadow-2xl transform -rotate-6 hover:rotate-0 transition-all duration-500">
                <div className="text-3xl font-bold text-[#2C3E50] mb-1">150+</div>
                <div className="text-gray-600 text-sm">Happy Families</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Showcase - Masonry Style */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-[#2C3E50] mb-6">
              Virtual <span className="text-[#D4AF37]">Walkthrough</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experience the luxury and comfort of The Sun Imperial through our curated gallery showcasing apartments, amenities, and lifestyle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Large Featured Image */}
            <div className="lg:col-span-2 lg:row-span-2 group relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500">
              <Image
                src="/images/business-2.jpg"
                alt="Luxury Apartment Interior"
                width={800}
                height={600}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-6 left-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
                <h3 className="text-2xl font-bold mb-2">Luxury Living Spaces</h3>
                <p className="text-white/80">Spacious apartments with modern amenities</p>
              </div>
            </div>

            {/* Medium Images */}
            <div className="group relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105">
              <Image
                src="/images/business-3.jpg"
                alt="Building Exterior"
                width={400}
                height={300}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#D4AF37]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>

            <div className="group relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 delay-100">
              <Image
                src="/images/business-4.jpg"
                alt="Community Amenities"
                width={400}
                height={300}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#F39C12]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>

            <div className="group relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 delay-200">
              <Image
                src="/images/business-5.jpg"
                alt="Modern Kitchen"
                width={400}
                height={300}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#D4AF37]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>

            <div className="group relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 delay-300">
              <Image
                src="/images/business-6.jpg"
                alt="Balcony View"
                width={400}
                height={300}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#F39C12]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          </div>

          <div className="text-center mt-12">
            <button className="bg-[#D4AF37] hover:bg-[#F39C12] text-black font-bold text-lg px-8 py-4 rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-500">
              View Complete Gallery
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"></div>
        
        <div className="container mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-[#2C3E50] mb-6">
              What Residents <span className="text-[#D4AF37]">Say</span>
            </h2>
            <p className="text-xl text-gray-600">Real experiences from our valued residents</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Featured Testimonial */}
            <div className="lg:col-span-2 relative">
              <div className="bg-white rounded-3xl p-12 shadow-2xl border border-[#D4AF37]/20 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-[#D4AF37]/20 to-transparent rounded-br-3xl"></div>
                <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-[#F39C12]/20 to-transparent rounded-tl-3xl"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-6">
                    {[...Array(4)].map((_, i) => (
                      <HiOutlineStar key={i} className="text-[#D4AF37] text-xl fill-current" />
                    ))}
                    {[...Array(1)].map((_, i) => (
                      <HiOutlineStar key={i} className="text-gray-300 text-xl" />
                    ))}
                  </div>
                  
                  <blockquote className="text-3xl md:text-4xl font-light text-[#2C3E50] mb-8 leading-relaxed">
                    "One <span className="font-bold text-[#D4AF37]">of the best apartment building</span> in nikol"
                  </blockquote>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-[#D4AF37] to-[#F39C12] rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-xl">N</span>
                    </div>
                    <div>
                      <div className="font-bold text-[#2C3E50] text-lg">Nikhil Mittaliya</div>
                      <div className="text-gray-600">Verified Resident</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-[#2C3E50]">
        <div className="container mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Frequently Asked <span className="text-[#D4AF37]">Questions</span>
            </h2>
            <p className="text-xl text-white/80">Everything you need to know about The Sun Imperial</p>
          </div>

          <div className="max-w-4xl mx-auto">
            {[
              {
                question: "What makes The Sun Imperial one of the best apartment buildings in Nikol?",
                answer: "Our commitment to quality construction, prime location near Kanba Hospital, and focus on resident satisfaction has earned us recognition as a top residential choice in Nikol."
              },
              {
                question: "What are the location advantages of living at The Sun Imperial?",
                answer: "We're strategically located near Kanba Hospital in Nikol, providing easy access to healthcare facilities while being part of Ahmedabad's developing residential corridor."
              },
              {
                question: "Are apartments currently available for rent or purchase?",
                answer: "Please contact us directly to inquire about current availability and pricing for our premium apartments in Nikol."
              }
            ].map((faq, index) => (
              <div key={index} className="mb-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
                <button
                  className="w-full text-left p-6 flex items-center justify-between hover:bg-white/5 transition-all duration-300"
                  onClick={() => toggleFaq(index)}
                >
                  <span className="text-lg font-semibold text-white pr-4">{faq.question}</span>
                  <HiOutlineChevronDown 
                    className={`text-[#D4AF37] text-xl flex-shrink-0 transition-transform duration-300 ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div className={`overflow-hidden transition-all duration-500 ${
                  openFaq === index ? 'max-h-96 pb-6' : 'max-h-0'
                }`}>
                  <div className="px-6 text-white/80 leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 bg-gradient-to-br from-[#D4AF37] to-[#F39C12] relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
          <div className="absolute bottom-20 right-20 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-white/5 rounded-full blur-lg"></div>
        </div>

        <div className="container mx-auto px-8 text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold text-black mb-8 leading-tight">
            Ready to Call <br />
            <span className="text-white">The Sun Imperial Home?</span>
          </h2>
          
          <p className="text-xl text-black/80 max-w-2xl mx-auto mb-12 leading-relaxed">
            Don't miss the opportunity to be part of Nikol's premier residential community. Schedule your private tour today and experience luxury living.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="group bg-black hover:bg-gray-900 text-white font-bold text-lg px-10 py-5 rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-500">
              <span className="flex items-center gap-3">
                <HiOutlinePhone className="group-hover:rotate-12 transition-transform duration-300" />
                Call Now
              </span>
            </button>
            <button className="group bg-white hover:bg-gray-100 text-black font-bold text-lg px-10 py-5 rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-500">
              <span className="flex items-center gap-3">
                Schedule Property Visit
                <HiOutlineArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-white border-t border-gray-200">
        <div className="container mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="group">
              <div className="w-16 h-16 bg-gradient-to-r from-[#D4AF37] to-[#F39C12] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <HiOutlineMapPin className="text-white text-2xl" />
              </div>
              <h3 className="font-bold text-[#2C3E50] mb-2">Location</h3>
              <p className="text-gray-600">Kanba Hospital, Nikol<br />Ahmedabad, Gujarat 380049</p>
            </div>

            <div className="group">
              <div className="w-16 h-16 bg-gradient-to-r from-[#D4AF37] to-[#F39C12] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <HiOutlinePhone className="text-white text-2xl" />
              </div>
              <h3 className="font-bold text-[#2C3E50] mb-2">Contact</h3>
              <p className="text-gray-600">Call for availability<br />and pricing details</p>
            </div>

            <div className="group">
              <div className="w-16 h-16 bg-gradient-to-r from-[#D4AF37] to-[#F39C12] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <HiOutlineStar className="text-white text-2xl" />
              </div>
              <h3 className="font-bold text-[#2C3E50] mb-2">Rating</h3>
              <p className="text-gray-600">4.3/5 from residents<br />Best in Nikol area</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}