'use client'

import { useState } from 'react'
import Image from 'next/image'
import { HiOutlineMapPin, HiOutlineClock, HiOutlineEnvelope, HiOutlinePhone, HiOutlineBuildingStorefront, HiOutlineArrowRight, HiOutlineCheckCircle } from 'react-icons/hi2'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    tourType: 'private',
    preferredDate: '',
    apartmentInterest: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    setSubmitted(true)
  }

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <main className="pt-16 lg:pt-20">
      {/* Hero Section with Golden Hour Background */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/business-1.jpg"
            alt="The Sun Imperial Contact"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#2C3E50]/95 via-[#2C3E50]/80 to-[#D4AF37]/20"></div>
          <div className="absolute inset-0 bg-[#D4AF37]/10"></div>
        </div>
        
        {/* Diagonal Ray Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-[#D4AF37]/20 to-transparent transform rotate-12 origin-top-right"></div>
          <div className="absolute top-20 right-10 w-2/3 h-full bg-gradient-to-bl from-[#F39C12]/15 to-transparent transform rotate-6 origin-top-right"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="transform -rotate-1">
              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
                <h1 className="text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                  Visit Nikol's
                  <span className="block text-[#D4AF37] transform rotate-1">Premier</span>
                  Apartments
                </h1>
                <p className="text-xl text-white/90 mb-8 leading-relaxed">
                  Schedule your private tour of The Sun Imperial and experience why we're recognized as one of the best apartment buildings in Nikol.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="bg-[#D4AF37] text-black px-8 py-4 rounded-2xl font-semibold hover:bg-[#F39C12] transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-[#D4AF37]/25 flex items-center justify-center group">
                    Schedule Property Visit
                    <HiOutlineArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                  <button className="border-2 border-white text-white px-8 py-4 rounded-2xl font-semibold hover:bg-white hover:text-[#2C3E50] transition-all duration-300 transform hover:scale-105">
                    Call Now
                  </button>
                </div>
              </div>
            </div>
            
            {/* Contact Quick Info */}
            <div className="space-y-6 transform rotate-1">
              <div className="bg-white/15 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                <div className="flex items-center space-x-4">
                  <div className="bg-[#D4AF37] p-3 rounded-xl">
                    <HiOutlineMapPin className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Location</h3>
                    <p className="text-white/80">Kanba Hospital, Nikol, Ahmedabad</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white/15 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                <div className="flex items-center space-x-4">
                  <div className="bg-[#F39C12] p-3 rounded-xl">
                    <HiOutlineClock className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Visit Hours</h3>
                    <p className="text-white/80">Daily 9:00 AM - 7:00 PM</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white/15 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                <div className="flex items-center space-x-4">
                  <div className="bg-[#D4AF37] p-3 rounded-xl">
                    <HiOutlineBuildingStorefront className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Property Type</h3>
                    <p className="text-white/80">Premium Apartment Building</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section - Diagonal Layout */}
      <section className="py-32 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-16 items-start">
            {/* Form Section - Rotated */}
            <div className="lg:col-span-8 transform -rotate-1">
              <div className="bg-white rounded-3xl shadow-2xl shadow-[#D4AF37]/10 p-8 lg:p-12">
                <div className="mb-8">
                  <h2 className="text-5xl font-bold text-[#2C3E50] mb-4">
                    Schedule Your
                    <span className="block text-[#D4AF37]">Private Tour</span>
                  </h2>
                  <p className="text-xl text-gray-600">
                    Experience quality living at The Sun Imperial. Book your personalized apartment viewing today.
                  </p>
                </div>

                {!submitted ? (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-[#2C3E50] mb-2">Full Name</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full px-4 py-4 rounded-xl border border-gray-200 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all duration-300"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-[#2C3E50] mb-2">Phone Number</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full px-4 py-4 rounded-xl border border-gray-200 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all duration-300"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#2C3E50] mb-2">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-4 rounded-xl border border-gray-200 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all duration-300"
                        required
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-[#2C3E50] mb-2">Tour Type</label>
                        <select
                          name="tourType"
                          value={formData.tourType}
                          onChange={handleInputChange}
                          className="w-full px-4 py-4 rounded-xl border border-gray-200 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all duration-300"
                        >
                          <option value="private">Private Tour</option>
                          <option value="virtual">Virtual Tour</option>
                          <option value="group">Group Tour</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-[#2C3E50] mb-2">Preferred Date</label>
                        <input
                          type="date"
                          name="preferredDate"
                          value={formData.preferredDate}
                          onChange={handleInputChange}
                          className="w-full px-4 py-4 rounded-xl border border-gray-200 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all duration-300"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#2C3E50] mb-2">Apartment Interest</label>
                      <select
                        name="apartmentInterest"
                        value={formData.apartmentInterest}
                        onChange={handleInputChange}
                        className="w-full px-4 py-4 rounded-xl border border-gray-200 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all duration-300"
                      >
                        <option value="">Select apartment type</option>
                        <option value="1bhk">1 BHK Apartment</option>
                        <option value="2bhk">2 BHK Apartment</option>
                        <option value="3bhk">3 BHK Apartment</option>
                        <option value="penthouse">Penthouse</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#2C3E50] mb-2">Message</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={4}
                        className="w-full px-4 py-4 rounded-xl border border-gray-200 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all duration-300"
                        placeholder="Tell us about your requirements..."
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#D4AF37] text-black px-8 py-4 rounded-2xl font-semibold hover:bg-[#F39C12] transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-[#D4AF37]/25 flex items-center justify-center group disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-black mr-3"></div>
                          Scheduling Tour...
                        </>
                      ) : (
                        <>
                          Schedule Property Visit
                          <HiOutlineArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                        </>
                      )}
                    </button>
                  </form>
                ) : (
                  <div className="text-center py-12">
                    <div className="bg-green-100 rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                      <HiOutlineCheckCircle className="w-10 h-10 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#2C3E50] mb-4">Tour Scheduled Successfully!</h3>
                    <p className="text-gray-600 mb-6">
                      Thank you for your interest in The Sun Imperial. Our team will contact you shortly to confirm your visit details.
                    </p>
                    <button
                      onClick={() => {setSubmitted(false); setFormData({name: '', email: '', phone: '', message: '', tourType: 'private', preferredDate: '', apartmentInterest: ''})}}
                      className="bg-[#D4AF37] text-black px-6 py-3 rounded-xl font-semibold hover:bg-[#F39C12] transition-all duration-300"
                    >
                      Schedule Another Tour
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Info Section - Counter-rotated */}
            <div className="lg:col-span-4 transform rotate-1">
              <div className="bg-[#2C3E50] rounded-3xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-6 text-[#D4AF37]">Why Visit Us?</h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-[#D4AF37] p-2 rounded-lg">
                      <HiOutlineCheckCircle className="w-5 h-5 text-black" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">One of the Best in Nikol</h4>
                      <p className="text-white/80 text-sm">Recognized as one of the best apartment buildings in Nikol area</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="bg-[#F39C12] p-2 rounded-lg">
                      <HiOutlineMapPin className="w-5 h-5 text-black" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Prime Location</h4>
                      <p className="text-white/80 text-sm">Near Kanba Hospital for medical convenience</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="bg-[#D4AF37] p-2 rounded-lg">
                      <HiOutlineBuildingStorefront className="w-5 h-5 text-black" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Quality Construction</h4>
                      <p className="text-white/80 text-sm">Professional property management with broker network support</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-white/20">
                  <h4 className="font-semibold mb-4 text-[#D4AF37]">Contact Information</h4>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <HiOutlineMapPin className="w-5 h-5 text-[#D4AF37]" />
                      <span className="text-sm">Kanba Hospital, Nikol, Ahmedabad, Gujarat 380049</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <HiOutlineEnvelope className="w-5 h-5 text-[#D4AF37]" />
                      <span className="text-sm">info@sunimperial.com</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <HiOutlinePhone className="w-5 h-5 text-[#D4AF37]" />
                      <span className="text-sm">Available upon request</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section with Asymmetric Layout */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-16 items-center">
            <div className="lg:col-span-1 transform -rotate-1">
              <div className="bg-gray-50 rounded-3xl p-8">
                <h2 className="text-4xl font-bold text-[#2C3E50] mb-6">
                  Find Us in
                  <span className="block text-[#D4AF37]">Nikol</span>
                </h2>
                <p className="text-gray-600 mb-8">
                  Strategically located near Kanba Hospital in the heart of Nikol, Ahmedabad. Easy access to healthcare facilities and growing residential community.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="bg-[#D4AF37] p-2 rounded-lg">
                      <HiOutlineMapPin className="w-4 h-4 text-black" />
                    </div>
                    <span className="text-sm font-medium">Near Kanba Hospital</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="bg-[#F39C12] p-2 rounded-lg">
                      <HiOutlineBuildingStorefront className="w-4 h-4 text-black" />
                    </div>
                    <span className="text-sm font-medium">Nikol Residential Area</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="bg-[#D4AF37] p-2 rounded-lg">
                      <HiOutlineClock className="w-4 h-4 text-black" />
                    </div>
                    <span className="text-sm font-medium">Open Daily 9 AM - 7 PM</span>
                  </div>
                </div>

                <button className="mt-8 bg-[#D4AF37] text-black px-6 py-3 rounded-xl font-semibold hover:bg-[#F39C12] transition-all duration-300 transform hover:scale-105">
                  Get Directions
                </button>
              </div>
            </div>
            
            <div className="lg:col-span-2 transform rotate-1">
              <div className="bg-gray-200 rounded-3xl h-96 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/20 to-[#F39C12]/10"></div>
                <div className="text-center z-10">
                  <HiOutlineMapPin className="w-16 h-16 text-[#D4AF37] mx-auto mb-4" />
                  <p className="text-[#2C3E50] font-semibold text-lg">Interactive Map</p>
                  <p className="text-gray-600">Kanba Hospital, Nikol, Ahmedabad</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section with Diagonal Elements */}
      <section className="py-32 bg-gradient-to-br from-[#2C3E50] to-gray-800 relative overflow-hidden">
        {/* Diagonal Background Elements */}
        <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-br from-[#D4AF37]/20 to-transparent transform -rotate-12 origin-top-left"></div>
        <div className="absolute bottom-0 right-0 w-1/2 h-2/3 bg-gradient-to-tl from-[#F39C12]/15 to-transparent transform rotate-6 origin-bottom-right"></div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl lg:text-6xl font-bold text-white mb-8">
            Ready to Call
            <span className="block text-[#D4AF37] transform rotate-1">The Sun Imperial</span>
            Home?
          </h2>
          <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
            Experience quality living at Nikol's premier apartment building. Schedule your visit today and discover why residents choose The Sun Imperial.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="bg-[#D4AF37] text-black px-10 py-5 rounded-2xl font-bold text-lg hover:bg-[#F39C12] transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-[#D4AF37]/25 flex items-center justify-center group">
              View Available Apartments
              <HiOutlineArrowRight className="ml-3 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            <button className="border-2 border-white text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white hover:text-[#2C3E50] transition-all duration-300 transform hover:scale-105">
              Download Floor Plans
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}