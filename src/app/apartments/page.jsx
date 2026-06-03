'use client'

import { useState } from 'react'
import Image from 'next/image'
import { HiOutlineCheckCircle, HiOutlineArrowRight, HiOutlineBolt, HiOutlineSparkles, HiOutlineHeart, HiOutlineChevronRight } from 'react-icons/hi2'

export default function Apartments() {
  const [activeFloorPlan, setActiveFloorPlan] = useState(0)
  const [selectedType, setSelectedType] = useState('all')

  const floorPlans = [
    {
      id: 1,
      type: '1BHK',
      name: 'Sunrise Studio',
      size: '650 sq ft',
      bedrooms: 1,
      bathrooms: 1,
      balcony: 1,
      price: '₹45 Lakhs',
      features: ['Premium flooring', 'Modular kitchen', 'Natural ventilation', 'Hospital proximity'],
      image: '/images/business-1.jpg'
    },
    {
      id: 2,
      type: '2BHK',
      name: 'Golden Vista',
      size: '1050 sq ft',
      bedrooms: 2,
      bathrooms: 2,
      balcony: 1,
      price: '₹68 Lakhs',
      features: ['Spacious living area', 'Master bedroom balcony', 'Premium fixtures', 'Vastu compliant'],
      image: '/images/business-2.jpg'
    },
    {
      id: 3,
      type: '3BHK',
      name: 'Imperial Suite',
      size: '1450 sq ft',
      bedrooms: 3,
      bathrooms: 3,
      balcony: 2,
      price: '₹89 Lakhs',
      features: ['Corner apartment', 'Dual aspect views', 'Walk-in wardrobe', 'Servant quarter'],
      image: '/images/business-3.jpg'
    }
  ]

  const specifications = [
    { category: 'Flooring', details: 'Premium vitrified tiles in living areas, anti-skid tiles in bathrooms' },
    { category: 'Kitchen', details: 'Modular kitchen with granite counter, stainless steel sink, provision for chimney' },
    { category: 'Electrical', details: 'Branded switches, adequate power points, TV & telephone points in all rooms' },
    { category: 'Plumbing', details: 'Concealed copper piping, premium bathroom fixtures, hot water provision' },
    { category: 'Doors & Windows', details: 'Hardwood door frames, powder coated aluminum windows with safety grills' },
    { category: 'Safety', details: 'Fire safety systems, earthquake resistant structure, CCTV surveillance' }
  ]

  const pricingTiers = [
    {
      name: 'Early Bird',
      discount: '12% Off',
      benefits: ['No registration charges', 'Free parking', '2 years maintenance', 'Gold loan assistance'],
      validity: 'Limited time offer',
      bgClass: 'bg-gradient-to-br from-[#D4AF37]/10 to-[#F39C12]/5'
    },
    {
      name: 'Festival Special',
      discount: '8% Off',
      benefits: ['Reduced registration', 'Interior consultation', '1 year maintenance', 'Loan processing help'],
      validity: 'Till month end',
      bgClass: 'bg-gradient-to-br from-[#2C3E50]/5 to-gray-100'
    }
  ]

  const apartmentTypes = ['all', '1BHK', '2BHK', '3BHK']

  const filteredPlans = selectedType === 'all' ? floorPlans : floorPlans.filter(plan => plan.type === selectedType)

  return (
    <div className="min-h-screen">
      {/* Hero Section with Diagonal Elements */}
      <section className="relative min-h-screen bg-gradient-to-br from-[#2C3E50] via-gray-800 to-[#2C3E50] overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <Image 
            src="/images/business-4.jpg" 
            alt="The Sun Imperial Apartments" 
            fill
            className="object-cover opacity-20"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2C3E50]/90 via-[#2C3E50]/70 to-transparent"></div>
        </div>

        {/* Diagonal Sun Ray Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full">
          <div className="absolute top-20 right-20 w-80 h-1 bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent transform rotate-12"></div>
          <div className="absolute top-40 right-10 w-96 h-1 bg-gradient-to-r from-transparent via-[#F39C12]/40 to-transparent transform rotate-12"></div>
          <div className="absolute top-60 right-32 w-72 h-1 bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent transform rotate-12"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 h-screen flex items-center">
          <div className="max-w-4xl">
            <div className="mb-8 transform -skew-x-3 inline-block">
              <span className="bg-[#D4AF37] text-black px-6 py-2 text-sm font-semibold uppercase tracking-wider">
                Premium Apartments in Nikol
              </span>
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-bold text-white mb-6 leading-none">
              Your Perfect
              <span className="block text-[#D4AF37] transform skew-x-2">Home Awaits</span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-gray-300 mb-8 max-w-2xl leading-relaxed">
              Discover thoughtfully designed apartments in one of the best residential buildings in Nikol, strategically located near Kanba Hospital.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button className="bg-[#D4AF37] text-black px-8 py-4 text-lg font-semibold hover:bg-[#F39C12] transition-all duration-300 transform hover:scale-105 hover:shadow-lg shadow-[#D4AF37]/30">
                View Available Apartments
              </button>
              <button className="border-2 border-[#D4AF37] text-[#D4AF37] px-8 py-4 text-lg font-semibold hover:bg-[#D4AF37] hover:text-black transition-all duration-300">
                Schedule Property Visit
              </button>
            </div>

            <div className="flex items-center gap-8 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <HiOutlineCheckCircle className="text-[#D4AF37]" />
                <span>4.3★ Rated</span>
              </div>
              <div className="flex items-center gap-2">
                <HiOutlineCheckCircle className="text-[#D4AF37]" />
                <span>Near Kanba Hospital</span>
              </div>
              <div className="flex items-center gap-2">
                <HiOutlineCheckCircle className="text-[#D4AF37]" />
                <span>Premium Location</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Floor Plans Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl lg:text-6xl font-bold text-[#2C3E50] mb-6">
              Thoughtfully Designed
              <span className="block text-[#D4AF37]">Floor Plans</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Each apartment at The Sun Imperial is designed to maximize space, natural light, and comfort for modern living.
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex justify-center mb-12">
            <div className="bg-gray-100 rounded-2xl p-2">
              {apartmentTypes.map(type => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                    selectedType === type 
                      ? 'bg-[#D4AF37] text-black shadow-lg' 
                      : 'text-gray-600 hover:text-[#D4AF37]'
                  }`}
                >
                  {type === 'all' ? 'All Types' : type}
                </button>
              ))}
            </div>
          </div>

          {/* Floor Plans Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {filteredPlans.map((plan, index) => (
              <div 
                key={plan.id} 
                className={`group cursor-pointer transform transition-all duration-500 hover:scale-105 ${
                  index === 1 ? 'lg:mt-12' : index === 2 ? 'lg:mt-24' : ''
                }`}
                onClick={() => setActiveFloorPlan(plan.id)}
              >
                <div className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100">
                  <div className="relative h-64 overflow-hidden">
                    <Image 
                      src={plan.image} 
                      alt={plan.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-[#D4AF37] text-black px-3 py-1 text-sm font-bold rounded-full">
                        {plan.type}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className="bg-white/90 backdrop-blur-sm text-[#2C3E50] px-3 py-1 text-sm font-bold rounded-full">
                        {plan.size}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-[#2C3E50] mb-2">{plan.name}</h3>
                    
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>{plan.bedrooms} Bed</span>
                        <span>{plan.bathrooms} Bath</span>
                        <span>{plan.balcony} Balcony</span>
                      </div>
                      <div className="text-2xl font-bold text-[#D4AF37]">{plan.price}</div>
                    </div>
                    
                    <div className="space-y-2 mb-6">
                      {plan.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <HiOutlineCheckCircle className="text-[#D4AF37] flex-shrink-0" />
                          <span className="text-sm text-gray-600">{feature}</span>
                        </div>
                      ))}
                    </div>
                    
                    <button className="w-full bg-gray-100 text-[#2C3E50] py-3 rounded-xl font-semibold hover:bg-[#D4AF37] hover:text-black transition-all duration-300 group flex items-center justify-center gap-2">
                      <span>View Details</span>
                      <HiOutlineArrowRight className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Floor Plan Viewer */}
      <section className="py-24 bg-gray-50 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-20 w-32 h-32 border-2 border-[#D4AF37] rounded-full"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 border-2 border-[#F39C12] rounded-full"></div>
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold text-[#2C3E50] mb-6">
                Interactive Floor Plan Viewer
              </h2>
              <p className="text-xl text-gray-600">
                Explore detailed 3D floor plans with room measurements and premium finishes
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
              <div className="grid lg:grid-cols-2">
                <div className="relative h-96 lg:h-auto">
                  <Image 
                    src={floorPlans[activeFloorPlan]?.image || '/images/business-5.jpg'} 
                    alt="Interactive Floor Plan"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-6 left-6">
                    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4">
                      <div className="text-sm text-gray-600 mb-1">Starting from</div>
                      <div className="text-2xl font-bold text-[#D4AF37]">₹45 Lakhs</div>
                    </div>
                  </div>
                </div>
                
                <div className="p-8 lg:p-12">
                  <h3 className="text-3xl font-bold text-[#2C3E50] mb-6">
                    3D Floor Plan Features
                  </h3>
                  
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-[#D4AF37]/20 p-3 rounded-xl">
                        <HiOutlineBolt className="text-[#D4AF37] text-xl" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-[#2C3E50] mb-2">Room Measurements</h4>
                        <p className="text-gray-600">Precise dimensions for every room to help plan your interiors</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <div className="bg-[#D4AF37]/20 p-3 rounded-xl">
                        <HiOutlineSparkles className="text-[#D4AF37] text-xl" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-[#2C3E50] mb-2">Premium Finishes</h4>
                        <p className="text-gray-600">Visualize high-quality materials and luxury fixtures</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <div className="bg-[#D4AF37]/20 p-3 rounded-xl">
                        <HiOutlineHeart className="text-[#D4AF37] text-xl" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-[#2C3E50] mb-2">Virtual Walkthrough</h4>
                        <p className="text-gray-600">Experience your future home with immersive 360° tours</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-8">
                    <button className="bg-[#D4AF37] text-black px-8 py-4 font-semibold hover:bg-[#F39C12] transition-all duration-300 rounded-xl flex items-center gap-2 group">
                      <span>Start Virtual Tour</span>
                      <HiOutlineArrowRight className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-[#2C3E50] mb-6">
              Premium Specifications
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every detail thoughtfully selected to deliver luxury living standards in one of the best apartment buildings in Nikol
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {specifications.map((spec, index) => (
                <div 
                  key={index}
                  className={`group p-8 rounded-3xl transition-all duration-300 hover:shadow-xl ${
                    index % 2 === 0 
                      ? 'bg-gradient-to-br from-gray-50 to-white border border-gray-100' 
                      : 'bg-gradient-to-br from-[#D4AF37]/5 to-white border border-[#D4AF37]/10'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl ${
                      index % 2 === 0 
                        ? 'bg-[#2C3E50] text-white' 
                        : 'bg-[#D4AF37] text-black'
                    }`}>
                      <HiOutlineCheckCircle className="text-xl" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-[#2C3E50] mb-3 group-hover:text-[#D4AF37] transition-colors">
                        {spec.category}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {spec.details}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing & Offers Section */}
      <section className="py-24 bg-gradient-to-br from-[#2C3E50] to-gray-800 relative overflow-hidden">
        {/* Diagonal Elements */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-20 w-60 h-1 bg-gradient-to-r from-[#D4AF37]/60 to-transparent transform -rotate-12"></div>
          <div className="absolute bottom-20 right-20 w-80 h-1 bg-gradient-to-r from-transparent to-[#F39C12]/50 transform rotate-12"></div>
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-6">
              Special Launch Offers
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Exclusive pricing for early investors in Nikol's premier residential destination
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
            {pricingTiers.map((tier, index) => (
              <div 
                key={index}
                className={`relative p-8 rounded-3xl border transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
                  index === 0 
                    ? 'border-[#D4AF37] bg-gradient-to-br from-[#D4AF37]/10 to-white' 
                    : 'border-gray-200 bg-white'
                }`}
              >
                {index === 0 && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-[#D4AF37] text-black px-6 py-2 text-sm font-bold rounded-full">
                      BEST VALUE
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-[#2C3E50] mb-2">{tier.name}</h3>
                  <div className="text-4xl font-bold text-[#D4AF37] mb-2">{tier.discount}</div>
                  <p className="text-gray-600">{tier.validity}</p>
                </div>
                
                <div className="space-y-3 mb-8">
                  {tier.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <HiOutlineCheckCircle className="text-[#D4AF37] flex-shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
                
                <button className={`w-full py-4 font-semibold rounded-xl transition-all duration-300 ${
                  index === 0 
                    ? 'bg-[#D4AF37] text-black hover:bg-[#F39C12]' 
                    : 'bg-[#2C3E50] text-white hover:bg-gray-700'
                }`}>
                  Claim This Offer
                </button>
              </div>
            ))}
          </div>

          {/* Investment Calculator CTA */}
          <div className="text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-white mb-4">
                Investment Calculator
              </h3>
              <p className="text-gray-300 mb-6">
                Calculate your ROI and explore financing options for your apartment purchase
              </p>
              <button className="bg-[#D4AF37] text-black px-8 py-4 font-semibold hover:bg-[#F39C12] transition-all duration-300 rounded-xl inline-flex items-center gap-2 group">
                <span>Calculate ROI</span>
                <HiOutlineArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-5xl font-bold text-[#2C3E50] mb-6">
              Ready to Find Your
              <span className="block text-[#D4AF37]">Dream Apartment?</span>
            </h2>
            
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Join the community at one of the best apartment buildings in Nikol. Schedule a personal tour and experience luxury living near Kanba Hospital.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-[#D4AF37] text-black px-10 py-5 text-lg font-semibold hover:bg-[#F39C12] transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl rounded-2xl">
                View Available Apartments
              </button>
              <button className="border-2 border-[#D4AF37] text-[#D4AF37] px-10 py-5 text-lg font-semibold hover:bg-[#D4AF37] hover:text-black transition-all duration-300 rounded-2xl">
                Schedule Property Visit
              </button>
            </div>
            
            <div className="mt-12 flex items-center justify-center gap-8 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <HiOutlineCheckCircle className="text-[#D4AF37]" />
                <span>No hidden charges</span>
              </div>
              <div className="flex items-center gap-2">
                <HiOutlineCheckCircle className="text-[#D4AF37]" />
                <span>Expert consultation</span>
              </div>
              <div className="flex items-center gap-2">
                <HiOutlineCheckCircle className="text-[#D4AF37]" />
                <span>Flexible payment plans</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}