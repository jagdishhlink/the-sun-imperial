'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { 
  HiOutlineSparkles, 
  HiOutlineUserGroup, 
  HiOutlineShieldCheck, 
  HiOutlineWrench,
  HiOutlineHeart,
  HiOutlineCheckCircle,
  HiOutlineArrowRight,
  HiOutlineBolt
} from 'react-icons/hi2'

export default function Amenities() {
  const [activeCategory, setActiveCategory] = useState('all')

  const amenityCategories = [
    { id: 'all', label: 'All Amenities', icon: HiOutlineSparkles },
    { id: 'wellness', label: 'Wellness & Fitness', icon: HiOutlineHeart },
    { id: 'community', label: 'Community Spaces', icon: HiOutlineUserGroup },
    { id: 'security', label: 'Security & Safety', icon: HiOutlineShieldCheck },
    { id: 'convenience', label: 'Modern Convenience', icon: HiOutlineBolt }
  ]

  const amenities = [
    {
      category: 'wellness',
      title: 'State-of-the-Art Fitness Center',
      description: 'Modern equipment and dedicated spaces for yoga and cardio workouts',
      image: '/images/business-1.jpg',
      features: ['Latest Cardio Equipment', 'Strength Training Zone', 'Yoga Studio', 'Personal Training Available']
    },
    {
      category: 'wellness',
      title: 'Rooftop Swimming Pool',
      description: 'Infinity-edge pool with panoramic views of Nikol skyline',
      image: '/images/business-2.jpg',
      features: ['25-meter Lap Pool', 'Children\'s Pool', 'Pool Deck Seating', 'Evening Pool Lighting']
    },
    {
      category: 'community',
      title: 'Grand Community Hall',
      description: 'Elegant event space for celebrations and community gatherings',
      image: '/images/business-3.jpg',
      features: ['300-person Capacity', 'Audio/Visual Equipment', 'Catering Kitchen', 'Professional Lighting']
    },
    {
      category: 'community',
      title: 'Children\'s Play Area',
      description: 'Safe and engaging playground designed for all age groups',
      image: '/images/business-4.jpg',
      features: ['Age-appropriate Equipment', 'Soft Play Surfaces', 'Shaded Seating Area', '24/7 Safety Monitoring']
    },
    {
      category: 'security',
      title: '24/7 Security System',
      description: 'Multi-layered security with professional guards and smart technology',
      image: '/images/business-5.jpg',
      features: ['CCTV Surveillance', 'Access Control System', 'Security Personnel', 'Emergency Response']
    },
    {
      category: 'convenience',
      title: 'Smart Home Technology',
      description: 'Integrated automation systems for modern apartment living',
      image: '/images/business-6.jpg',
      features: ['Smart Lighting Control', 'Climate Automation', 'Security Integration', 'Mobile App Access']
    },
    {
      category: 'convenience',
      title: 'Premium Parking Facilities',
      description: 'Covered parking with electric vehicle charging stations',
      image: '/images/business-7.jpg',
      features: ['Covered Parking Spaces', 'EV Charging Stations', 'Visitor Parking', 'Security Cameras']
    },
    {
      category: 'wellness',
      title: 'Landscaped Gardens',
      description: 'Beautifully maintained green spaces throughout the property',
      image: '/images/business-8.jpg',
      features: ['Native Plant Species', 'Walking Paths', 'Meditation Zones', 'Outdoor Seating']
    }
  ]

  const filteredAmenities = activeCategory === 'all' 
    ? amenities 
    : amenities.filter(amenity => amenity.category === activeCategory)

  return (
    <main className="pt-16 lg:pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden bg-gradient-to-br from-[#2C3E50] via-gray-800 to-[#2C3E50]">
        <div className="absolute inset-0">
          <Image
            src="/images/business-1.jpg"
            alt="Luxury amenities at The Sun Imperial"
            fill
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2C3E50]/90 via-[#2C3E50]/70 to-transparent"></div>
        </div>
        
        {/* Diagonal overlay */}
        <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-bl from-[#D4AF37]/10 to-transparent transform rotate-12 origin-top-right"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 bg-[#D4AF37]/20 backdrop-blur-sm rounded-full px-6 py-3 mb-8">
              <HiOutlineSparkles className="w-5 h-5 text-[#D4AF37]" />
              <span className="text-[#D4AF37] font-medium">Premium Lifestyle Amenities</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              World-Class
              <span className="block text-[#D4AF37]">Amenities</span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-gray-300 mb-12 leading-relaxed max-w-2xl">
              Experience luxury living with our comprehensive range of premium amenities designed for modern lifestyle in Nikol's best apartment building.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6">
              <Link href="/apartments" className="inline-flex items-center justify-center gap-3 bg-[#D4AF37] text-black px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-[#F39C12] transform hover:scale-105 transition-all duration-300">
                View Available Apartments
                <HiOutlineArrowRight className="w-5 h-5" />
              </Link>
              
              <Link href="/contact" className="inline-flex items-center justify-center gap-3 border-2 border-[#D4AF37] text-[#D4AF37] px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-[#D4AF37] hover:text-black transition-all duration-300">
                Schedule Property Visit
              </Link>
            </div>
          </div>
        </div>
        
        {/* Floating elements */}
        <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-[#D4AF37]/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-1/3 left-1/4 w-24 h-24 bg-[#F39C12]/20 rounded-full blur-lg animate-pulse delay-1000"></div>
      </section>

      {/* Amenity Categories Filter */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-[#2C3E50] mb-6">
              Explore Our Premium Amenities
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover the comprehensive range of luxury amenities that make The Sun Imperial one of the best apartment buildings in Nikol.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {amenityCategories.map((category) => {
              const IconComponent = category.icon
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`inline-flex items-center gap-3 px-6 py-3 rounded-2xl font-medium transition-all duration-300 ${
                    activeCategory === category.id
                      ? 'bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/20'
                      : 'bg-white text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <IconComponent className="w-5 h-5" />
                  {category.label}
                </button>
              )
            })}
          </div>

          {/* Amenities Grid */}
          <div className="grid lg:grid-cols-2 gap-12">
            {filteredAmenities.map((amenity, index) => (
              <div
                key={index}
                className={`group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 ${
                  index % 2 === 0 ? 'lg:translate-y-0' : 'lg:translate-y-12'
                }`}
              >
                <div className="relative h-80 overflow-hidden">
                  <Image
                    src={amenity.image}
                    alt={amenity.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  
                  {/* Diagonal accent */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#D4AF37]/80 to-transparent transform rotate-45 translate-x-16 -translate-y-16"></div>
                </div>
                
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-[#2C3E50] mb-4 group-hover:text-[#D4AF37] transition-colors duration-300">
                    {amenity.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {amenity.description}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-3">
                    {amenity.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-2">
                        <HiOutlineCheckCircle className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                        <span className="text-sm text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenity Booking System Feature */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/5 via-transparent to-[#F39C12]/5"></div>
        
        {/* Diagonal background element */}
        <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-br from-[#2C3E50]/5 to-transparent transform -skew-x-12 -translate-x-1/4"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-8 -left-8 w-32 h-32 bg-[#D4AF37]/10 rounded-full blur-2xl"></div>
              <div className="relative bg-gradient-to-br from-[#2C3E50] to-gray-800 rounded-3xl p-8 text-white transform rotate-3 hover:rotate-1 transition-transform duration-500">
                <HiOutlineWrench className="w-12 h-12 text-[#D4AF37] mb-6" />
                <h3 className="text-3xl font-bold mb-4">Smart Amenity Booking</h3>
                <p className="text-gray-300 mb-6">
                  Reserve community facilities, book fitness sessions, and manage amenity access through our integrated online system.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <HiOutlineCheckCircle className="w-5 h-5 text-[#D4AF37]" />
                    <span>Online Facility Reservation</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <HiOutlineCheckCircle className="w-5 h-5 text-[#D4AF37]" />
                    <span>Real-time Availability</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <HiOutlineCheckCircle className="w-5 h-5 text-[#D4AF37]" />
                    <span>Mobile App Integration</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <div className="inline-flex items-center gap-2 bg-[#D4AF37]/20 rounded-full px-6 py-3 mb-8">
                <HiOutlineBolt className="w-5 h-5 text-[#D4AF37]" />
                <span className="text-[#D4AF37] font-medium">Smart Technology</span>
              </div>
              
              <h2 className="text-4xl lg:text-5xl font-bold text-[#2C3E50] mb-6 leading-tight">
                Seamless Amenity
                <span className="text-[#D4AF37]"> Management</span>
              </h2>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Experience the future of apartment living with our intelligent amenity booking system. Reserve community spaces, schedule fitness sessions, and access facilities with ease.
              </p>
              
              <div className="grid grid-cols-2 gap-8 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#D4AF37] mb-2">24/7</div>
                  <div className="text-gray-600">Online Access</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#D4AF37] mb-2">15+</div>
                  <div className="text-gray-600">Bookable Amenities</div>
                </div>
              </div>
              
              <Link href="/contact" className="inline-flex items-center gap-3 bg-[#D4AF37] text-black px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-[#F39C12] transform hover:scale-105 transition-all duration-300">
                Learn More About Our System
                <HiOutlineArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Features Showcase */}
      <section className="py-32 bg-gradient-to-br from-[#2C3E50] to-gray-800 relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/business-9.jpg"
            alt="Premium amenities showcase"
            fill
            className="object-cover opacity-10"
          />
        </div>
        
        {/* Diagonal light rays */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#D4AF37]/20 to-transparent transform rotate-45 translate-x-48 -translate-y-48"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-[#F39C12]/10 to-transparent transform rotate-45 -translate-x-48 translate-y-48"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 bg-[#D4AF37]/20 backdrop-blur-sm rounded-full px-6 py-3 mb-8">
              <HiOutlineSparkles className="w-5 h-5 text-[#D4AF37]" />
              <span className="text-[#D4AF37] font-medium">Why Choose Our Amenities</span>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Premium Lifestyle Features
            </h2>
            
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Discover what makes our amenities stand out in Nikol's residential landscape.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: HiOutlineShieldCheck,
                title: '24/7 Maintenance',
                description: 'Professional maintenance team ensures all amenities are always in perfect condition'
              },
              {
                icon: HiOutlineUserGroup,
                title: 'Community Events',
                description: 'Regular social activities and events to build strong neighborhood connections'
              },
              {
                icon: HiOutlineBolt,
                title: 'Smart Integration',
                description: 'All amenities connected through our intelligent building management system'
              },
              {
                icon: HiOutlineHeart,
                title: 'Wellness Focus',
                description: 'Comprehensive health and wellness facilities for physical and mental well-being'
              },
              {
                icon: HiOutlineWrench,
                title: 'Modern Equipment',
                description: 'Latest technology and equipment across all recreational and fitness facilities'
              },
              {
                icon: HiOutlineSparkles,
                title: 'Luxury Standards',
                description: 'Five-star hotel quality amenities that exceed expectations every day'
              }
            ].map((feature, index) => {
              const IconComponent = feature.icon
              return (
                <div
                  key={index}
                  className={`group bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all duration-500 ${
                    index % 2 === 0 ? 'transform hover:-translate-y-2' : 'transform hover:translate-y-2'
                  }`}
                >
                  <div className="w-16 h-16 bg-[#D4AF37]/20 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#D4AF37]/30 transition-colors duration-300">
                    <IconComponent className="w-8 h-8 text-[#D4AF37]" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-[#D4AF37] transition-colors duration-300">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-300 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gray-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#D4AF37]/10 to-transparent transform skew-x-12 translate-x-1/4"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl lg:text-5xl font-bold text-[#2C3E50] mb-6">
              Experience Luxury Living Today
            </h2>
            
            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
              Schedule a private tour to experience our world-class amenities firsthand and discover why we're recognized as one of the best apartment buildings in Nikol.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link href="/apartments" className="inline-flex items-center justify-center gap-3 bg-[#D4AF37] text-black px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-[#F39C12] transform hover:scale-105 transition-all duration-300 shadow-lg shadow-[#D4AF37]/20">
                View Available Apartments
                <HiOutlineArrowRight className="w-5 h-5" />
              </Link>
              
              <Link href="/contact" className="inline-flex items-center justify-center gap-3 border-2 border-[#D4AF37] text-[#D4AF37] px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-[#D4AF37] hover:text-black transition-all duration-300">
                Schedule Property Visit
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}