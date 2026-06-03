'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { HiOutlineMapPin, HiOutlineArrowRight, HiOutlineBuildingStorefront, HiOutlineTruck, HiOutlineHeart, HiOutlineCheckCircle, HiOutlineSparkles, HiOutlineClock } from 'react-icons/hi2';

export default function LocationPage() {
  const [selectedRadius, setSelectedRadius] = useState(1);
  const [activeCategory, setActiveCategory] = useState('healthcare');

  const nearbyPlaces = {
    healthcare: [
      { name: 'Kanba Hospital', distance: '0.1 km', type: 'Multi-specialty Hospital', walk: '2 min' },
      { name: 'Sterling Hospital', distance: '2.8 km', type: 'Super Specialty Hospital', walk: '8 min drive' },
      { name: 'Sheth V.S. General Hospital', distance: '4.2 km', type: 'Government Hospital', walk: '12 min drive' },
      { name: 'Apollo Hospitals', distance: '6.5 km', type: 'Premium Healthcare', walk: '18 min drive' }
    ],
    education: [
      { name: 'Kendriya Vidyalaya Nikol', distance: '1.2 km', type: 'Central Government School', walk: '15 min walk' },
      { name: 'St. Xavier\'s School', distance: '3.4 km', type: 'Private School', walk: '10 min drive' },
      { name: 'Gujarat University', distance: '8.7 km', type: 'State University', walk: '25 min drive' },
      { name: 'IIM Ahmedabad', distance: '12.3 km', type: 'Premier Management Institute', walk: '35 min drive' }
    ],
    shopping: [
      { name: 'Nikol Market', distance: '0.8 km', type: 'Local Shopping Center', walk: '10 min walk' },
      { name: 'Ahmedabad One Mall', distance: '5.2 km', type: 'Premium Shopping Mall', walk: '15 min drive' },
      { name: 'Alpha One Mall', distance: '7.1 km', type: 'Entertainment & Shopping', walk: '20 min drive' },
      { name: 'Gulmohar Park Mall', distance: '6.8 km', type: 'Lifestyle Shopping', walk: '19 min drive' }
    ],
    transport: [
      { name: 'Nikol Bus Stand', distance: '0.5 km', type: 'BRTS & City Bus', walk: '6 min walk' },
      { name: 'Naroda BRTS Station', distance: '2.1 km', type: 'Bus Rapid Transit', walk: '6 min drive' },
      { name: 'Ahmedabad Railway Station', distance: '11.2 km', type: 'Main Railway Junction', walk: '30 min drive' },
      { name: 'Sardar Vallabhbhai Patel International Airport', distance: '18.5 km', type: 'International Airport', walk: '45 min drive' }
    ]
  };

  const investmentFactors = [
    {
      title: 'Healthcare Hub Advantage',
      description: 'Proximity to Kanba Hospital creates consistent rental demand from medical professionals',
      impact: '+15% rental yield',
      icon: HiOutlineHeart
    },
    {
      title: 'Infrastructure Development',
      description: 'Nikol is part of Ahmedabad\'s expanding urban corridor with ongoing infrastructure projects',
      impact: '+20% capital appreciation',
      icon: HiOutlineTruck
    },
    {
      title: 'Educational Corridor',
      description: 'Growing number of schools and colleges in the area attracts families',
      impact: '+12% property value',
      icon: HiOutlineSparkles
    },
    {
      title: 'Connectivity Premium',
      description: 'BRTS connectivity and planned metro extension enhance location value',
      impact: '+18% future growth',
      icon: HiOutlineCheckCircle
    }
  ];

  return (
    <main className="pt-16 lg:pt-20">
      {/* Hero Section with Diagonal Overlay */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/business-7.jpg"
            alt="Nikol Location View"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#2C3E50]/90 via-[#2C3E50]/70 to-transparent"></div>
          {/* Diagonal Golden Overlay */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-[#D4AF37]/20 to-transparent transform skew-x-12 origin-top-right"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center mb-6">
              <HiOutlineMapPin className="w-8 h-8 text-[#D4AF37] mr-3" />
              <span className="text-[#D4AF37] font-semibold text-lg">Prime Nikol Location</span>
            </div>
            <h1 className="text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Strategic Location
              <span className="block text-[#D4AF37]">Healthcare Hub</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Experience one of the best apartment buildings in Nikol, strategically located near Kanba Hospital in the heart of Ahmedabad's growing residential corridor.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-[#D4AF37] text-black px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-[#F39C12] transition-all transform hover:scale-105 flex items-center gap-2">
                Investment Calculator
                <HiOutlineArrowRight className="w-5 h-5" />
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-white hover:text-[#2C3E50] transition-all">
                Neighborhood Guide
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Location Highlights Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-[#2C3E50] mb-6">
              Why Nikol is the
              <span className="block text-[#D4AF37]">Smart Choice</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Located in Ahmedabad's fastest-growing residential hub with unmatched connectivity and amenities
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Healthcare Advantage */}
            <div className="group relative">
              <div className="bg-gradient-to-br from-[#D4AF37]/10 to-[#F39C12]/5 rounded-3xl p-8 h-full border border-[#D4AF37]/20 hover:border-[#D4AF37]/40 transition-all transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-[#D4AF37] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <HiOutlineHeart className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#2C3E50] mb-4">Healthcare Hub</h3>
                <p className="text-gray-600 mb-6">
                  Immediate access to Kanba Hospital and proximity to Sterling Hospital makes this location ideal for medical professionals and families.
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Kanba Hospital</span>
                    <span className="text-[#D4AF37] font-semibold">2 min walk</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Sterling Hospital</span>
                    <span className="text-[#D4AF37] font-semibold">8 min drive</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Connectivity Excellence */}
            <div className="group relative">
              <div className="bg-gradient-to-br from-[#2C3E50]/10 to-gray-100 rounded-3xl p-8 h-full border border-gray-200 hover:border-[#D4AF37]/40 transition-all transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-[#2C3E50] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <HiOutlineTruck className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#2C3E50] mb-4">Superior Connectivity</h3>
                <p className="text-gray-600 mb-6">
                  BRTS connectivity and planned metro extension provide seamless access to entire Ahmedabad metropolitan area.
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">BRTS Station</span>
                    <span className="text-[#D4AF37] font-semibold">6 min walk</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Airport</span>
                    <span className="text-[#D4AF37] font-semibold">45 min drive</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Investment Growth */}
            <div className="group relative">
              <div className="bg-gradient-to-br from-[#F39C12]/10 to-[#D4AF37]/5 rounded-3xl p-8 h-full border border-[#F39C12]/20 hover:border-[#D4AF37]/40 transition-all transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-[#F39C12] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <HiOutlineSparkles className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#2C3E50] mb-4">Growth Potential</h3>
                <p className="text-gray-600 mb-6">
                  Nikol is experiencing rapid development with new infrastructure projects driving property value appreciation.
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Capital Appreciation</span>
                    <span className="text-[#D4AF37] font-semibold">+20% YoY</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Rental Yield</span>
                    <span className="text-[#D4AF37] font-semibold">+15% premium</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Nearby Places */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-[#2C3E50] mb-6">
              Everything You Need
              <span className="block text-[#D4AF37]">Within Reach</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore the convenience of living in Nikol with essential amenities and services at your doorstep
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Category Selector */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-3xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-[#2C3E50] mb-6">Explore Categories</h3>
                <div className="space-y-3">
                  {Object.keys(nearbyPlaces).map((category) => (
                    <button
                      key={category}
                      onClick={() => setActiveCategory(category)}
                      className={`w-full text-left p-4 rounded-2xl transition-all font-semibold capitalize ${
                        activeCategory === category
                          ? 'bg-[#D4AF37] text-black'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>

                <div className="mt-8 p-6 bg-gradient-to-br from-[#D4AF37]/10 to-[#F39C12]/5 rounded-2xl">
                  <h4 className="font-bold text-[#2C3E50] mb-2">Location Advantage</h4>
                  <p className="text-sm text-gray-600">
                    Recognized as one of the best apartment buildings in Nikol for its strategic location and quality living.
                  </p>
                </div>
              </div>
            </div>

            {/* Places List */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-3xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-[#2C3E50] mb-6 capitalize">
                  {activeCategory} Nearby
                </h3>
                <div className="space-y-4">
                  {nearbyPlaces[activeCategory].map((place, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-[#D4AF37]/10 transition-colors group"
                    >
                      <div className="flex-1">
                        <h4 className="font-semibold text-[#2C3E50] mb-1">{place.name}</h4>
                        <p className="text-gray-600 text-sm">{place.type}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-[#D4AF37] font-bold">{place.distance}</div>
                        <div className="text-gray-500 text-sm flex items-center gap-1">
                          <HiOutlineClock className="w-3 h-3" />
                          {place.walk}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Investment Calculator Section */}
      <section className="py-24 bg-[#2C3E50] relative overflow-hidden">
        {/* Diagonal Golden Elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-bl from-[#D4AF37]/10 to-transparent transform skew-x-12 origin-top-right"></div>
        <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-gradient-to-tr from-[#F39C12]/5 to-transparent transform -skew-x-12 origin-bottom-left"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-5xl font-bold text-white mb-6">
                Investment
                <span className="block text-[#D4AF37]">Growth Factors</span>
              </h2>
              <p className="text-xl text-gray-300 mb-12">
                Understand why The Sun Imperial represents one of the smartest real estate investments in Nikol's growing market.
              </p>

              <div className="space-y-8">
                {investmentFactors.map((factor, index) => (
                  <div key={index} className="flex gap-4 group">
                    <div className="w-12 h-12 bg-[#D4AF37] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <factor.icon className="w-6 h-6 text-black" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">{factor.title}</h3>
                      <p className="text-gray-300 mb-2">{factor.description}</p>
                      <div className="text-[#D4AF37] font-semibold">{factor.impact}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-2xl">
              <h3 className="text-2xl font-bold text-[#2C3E50] mb-6">Investment Calculator</h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Investment Amount (₹)</label>
                  <input
                    type="number"
                    placeholder="50,00,000"
                    className="w-full p-4 border border-gray-200 rounded-2xl focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Investment Period (Years)</label>
                  <select className="w-full p-4 border border-gray-200 rounded-2xl focus:border-[#D4AF37] focus:outline-none">
                    <option>5 Years</option>
                    <option>7 Years</option>
                    <option>10 Years</option>
                  </select>
                </div>

                <div className="bg-gradient-to-br from-[#D4AF37]/10 to-[#F39C12]/5 rounded-2xl p-6">
                  <h4 className="font-bold text-[#2C3E50] mb-4">Projected Returns</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Capital Appreciation (20% YoY)</span>
                      <span className="font-bold text-[#2C3E50]">₹1,24,41,600</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Rental Income (15% yield)</span>
                      <span className="font-bold text-[#2C3E50]">₹37,50,000</span>
                    </div>
                    <div className="border-t border-[#D4AF37]/30 pt-2 mt-4">
                      <div className="flex justify-between text-lg">
                        <span className="font-bold text-[#2C3E50]">Total Return</span>
                        <span className="font-bold text-[#D4AF37]">₹1,61,91,600</span>
                      </div>
                    </div>
                  </div>
                </div>

                <button className="w-full bg-[#D4AF37] text-black py-4 rounded-2xl font-semibold text-lg hover:bg-[#F39C12] transition-all transform hover:scale-105">
                  Get Detailed Analysis
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Neighborhood Lifestyle */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-[#2C3E50] mb-6">
              Nikol Lifestyle
              <span className="block text-[#D4AF37]">Experience</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover what makes living in Nikol special - from healthcare convenience to growing community amenities
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/5] relative rounded-3xl overflow-hidden">
                <Image
                  src="/images/business-8.jpg"
                  alt="Nikol Neighborhood"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </div>
              
              {/* Floating Stats */}
              <div className="absolute -top-8 -right-8 bg-white rounded-2xl p-6 shadow-xl">
                <div className="text-3xl font-bold text-[#D4AF37]">4.3★</div>
                <div className="text-sm text-gray-600">Resident Rating</div>
              </div>
              
              <div className="absolute -bottom-8 -left-8 bg-white rounded-2xl p-6 shadow-xl">
                <div className="text-3xl font-bold text-[#2C3E50]">0.1km</div>
                <div className="text-sm text-gray-600">to Hospital</div>
              </div>
            </div>

            <div>
              <div className="space-y-8">
                <div className="flex gap-4 items-start group">
                  <div className="w-12 h-12 bg-[#D4AF37]/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#D4AF37] transition-colors">
                    <HiOutlineBuildingStorefront className="w-6 h-6 text-[#D4AF37] group-hover:text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#2C3E50] mb-2">Shopping & Dining</h3>
                    <p className="text-gray-600">
                      Local markets and upcoming retail developments provide convenient shopping options within walking distance.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start group">
                  <div className="w-12 h-12 bg-[#F39C12]/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#F39C12] transition-colors">
                    <HiOutlineCheckCircle className="w-6 h-6 text-[#F39C12] group-hover:text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#2C3E50] mb-2">Quality Education</h3>
                    <p className="text-gray-600">
                      Access to reputed schools including Kendriya Vidyalaya and St. Xavier's within the vicinity.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start group">
                  <div className="w-12 h-12 bg-[#2C3E50]/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#2C3E50] transition-colors">
                    <HiOutlineMapPin className="w-6 h-6 text-[#2C3E50] group-hover:text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#2C3E50] mb-2">Future Development</h3>
                    <p className="text-gray-600">
                      Planned infrastructure improvements including metro connectivity will further enhance location value.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-6 bg-gradient-to-br from-[#D4AF37]/10 to-[#F39C12]/5 rounded-2xl">
                <h4 className="font-bold text-[#2C3E50] mb-3">Resident Testimonial</h4>
                <blockquote className="text-gray-700 italic">
                  "One of the best apartment buildings in Nikol"
                </blockquote>
                <cite className="text-[#D4AF37] font-semibold mt-2 block">— Nikhil Mittaliya</cite>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-[#2C3E50] to-gray-800 relative overflow-hidden">
        {/* Diagonal Elements */}
        <div className="absolute top-0 right-0 w-2/5 h-full bg-gradient-to-bl from-[#D4AF37]/20 to-transparent transform skew-x-12 origin-top-right"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-5xl lg:text-6xl font-bold text-white mb-6">
              Ready to Invest in
              <span className="block text-[#D4AF37]">Nikol's Best?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
              Join the growing community of residents who chose quality living in one of the best apartment buildings in Nikol.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button className="bg-[#D4AF37] text-black px-10 py-4 rounded-2xl font-semibold text-lg hover:bg-[#F39C12] transition-all transform hover:scale-105 flex items-center justify-center gap-2">
                Schedule Property Visit
                <HiOutlineArrowRight className="w-5 h-5" />
              </button>
              <button className="border-2 border-white text-white px-10 py-4 rounded-2xl font-semibold text-lg hover:bg-white hover:text-[#2C3E50] transition-all">
                View Available Apartments
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}