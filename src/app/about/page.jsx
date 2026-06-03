import Image from 'next/image'
import { HiOutlineStar, HiOutlineCheckCircle, HiOutlineUserGroup, HiOutlineBuildingStorefront, HiOutlineHeart, HiOutlineSparkles, HiOutlineShieldCheck } from 'react-icons/hi2'

export default function About() {
  return (
    <main className="pt-16 lg:pt-20">
      {/* Hero Section with Diagonal Layout */}
      <section className="relative min-h-[70vh] overflow-hidden bg-gradient-to-br from-[#2C3E50] via-gray-800 to-gray-900">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute -top-20 -right-40 w-96 h-96 bg-gradient-to-br from-[#D4AF37]/30 to-[#F39C12]/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 -left-20 w-80 h-80 bg-gradient-to-tr from-[#F39C12]/20 to-[#D4AF37]/30 rounded-full blur-2xl"></div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-32 grid lg:grid-cols-2 gap-16 items-center">
          <div className="transform -rotate-2 space-y-8">
            <div className="inline-block px-4 py-2 bg-[#D4AF37]/20 border border-[#D4AF37]/30 rounded-full">
              <span className="text-[#D4AF37] text-sm font-medium">Our Story</span>
            </div>
            <h1 className="text-6xl lg:text-7xl font-bold text-white leading-tight">
              Where Quality
              <span className="block text-transparent bg-gradient-to-r from-[#D4AF37] to-[#F39C12] bg-clip-text">
                Meets Community
              </span>
            </h1>
            <p className="text-xl text-gray-200 max-w-lg">
              Discover the story behind Nikol's premier apartment building and our commitment to exceptional living experiences.
            </p>
          </div>
          
          <div className="relative transform rotate-3">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-[#D4AF37]/20">
              <Image
                src="/images/business-2.jpg"
                alt="The Sun Imperial Building"
                width={600}
                height={400}
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                <div className="flex items-center space-x-2 text-white">
                  <HiOutlineStar className="w-5 h-5 text-[#D4AF37]" />
                  <span className="font-semibold">4.3/5 Rating</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 space-y-8">
              <div className="transform -rotate-1">
                <h2 className="text-5xl font-bold text-[#2C3E50] mb-6">
                  Building Excellence in 
                  <span className="text-[#D4AF37]"> Nikol</span>
                </h2>
                <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                  <p>
                    The Sun Imperial stands as a landmark residential development in Nikol, Ahmedabad. Built with attention to quality and resident satisfaction, we've earned recognition as one of the area's finest apartment buildings.
                  </p>
                  <p>
                    Our strategic location near Kanba Hospital provides residents with convenient access to healthcare while being part of Nikol's growing residential community. Every detail has been carefully considered to create not just apartments, but homes where families thrive.
                  </p>
                </div>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-6 mt-12">
                <div className="bg-gradient-to-br from-[#D4AF37]/10 to-[#F39C12]/5 p-6 rounded-2xl border border-[#D4AF37]/20">
                  <HiOutlineSparkles className="w-8 h-8 text-[#D4AF37] mb-4" />
                  <h3 className="font-semibold text-[#2C3E50] mb-2">Quality First</h3>
                  <p className="text-gray-600">Premium construction with attention to every detail</p>
                </div>
                <div className="bg-gradient-to-br from-[#F39C12]/10 to-[#D4AF37]/5 p-6 rounded-2xl border border-[#F39C12]/20">
                  <HiOutlineHeart className="w-8 h-8 text-[#F39C12] mb-4" />
                  <h3 className="font-semibold text-[#2C3E50] mb-2">Community Focus</h3>
                  <p className="text-gray-600">Building connections and lasting relationships</p>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-5">
              <div className="relative transform rotate-2">
                <div className="absolute -inset-4 bg-gradient-to-r from-[#D4AF37]/20 to-[#F39C12]/20 rounded-3xl blur"></div>
                <div className="relative bg-white p-8 rounded-3xl shadow-xl">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <span className="text-[#2C3E50] font-medium">Resident Satisfaction</span>
                      <span className="text-2xl font-bold text-[#D4AF37]">4.3★</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div className="bg-gradient-to-r from-[#D4AF37] to-[#F39C12] h-3 rounded-full" style={{width: '86%'}}></div>
                    </div>
                    <p className="text-sm text-gray-600 italic">
                      "One off the best apartment building in nikol"
                    </p>
                    <p className="text-xs text-gray-500">— Nikhil Mittaliya, Resident</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-32 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20 transform -rotate-1">
            <h2 className="text-5xl lg:text-6xl font-bold text-[#2C3E50] mb-6">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do at The Sun Imperial
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            <div className="group transform -rotate-2 hover:rotate-0 transition-transform duration-500">
              <div className="bg-white p-10 rounded-3xl shadow-lg shadow-[#D4AF37]/10 border border-[#D4AF37]/10 hover:shadow-xl hover:shadow-[#D4AF37]/20 transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-[#D4AF37] to-[#F39C12] rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                  <HiOutlineShieldCheck className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#2C3E50] mb-4">Quality Assurance</h3>
                <p className="text-gray-600 leading-relaxed">
                  Every apartment is built to the highest standards with premium materials and expert craftsmanship that stands the test of time.
                </p>
              </div>
            </div>
            
            <div className="group transform rotate-1 hover:rotate-0 transition-transform duration-500">
              <div className="bg-white p-10 rounded-3xl shadow-lg shadow-[#F39C12]/10 border border-[#F39C12]/10 hover:shadow-xl hover:shadow-[#F39C12]/20 transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-[#F39C12] to-[#D4AF37] rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                  <HiOutlineUserGroup className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#2C3E50] mb-4">Community Building</h3>
                <p className="text-gray-600 leading-relaxed">
                  We foster a sense of belonging where neighbors become friends and apartments become true homes filled with warmth.
                </p>
              </div>
            </div>
            
            <div className="group transform -rotate-1 hover:rotate-0 transition-transform duration-500">
              <div className="bg-white p-10 rounded-3xl shadow-lg shadow-[#D4AF37]/10 border border-[#D4AF37]/10 hover:shadow-xl hover:shadow-[#D4AF37]/20 transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-[#D4AF37] to-[#F39C12] rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                  <HiOutlineBuildingStorefront className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#2C3E50] mb-4">Strategic Location</h3>
                <p className="text-gray-600 leading-relaxed">
                  Prime positioning near Kanba Hospital in Nikol's growing residential corridor offers convenience and future value.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recognition & Trust Section */}
      <section className="py-24 bg-[#2C3E50] overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="grid grid-cols-2 gap-6">
                <div className="transform rotate-3">
                  <Image
                    src="/images/business-4.jpg"
                    alt="The Sun Imperial Exterior"
                    width={300}
                    height={250}
                    className="w-full h-48 object-cover rounded-2xl shadow-lg"
                  />
                </div>
                <div className="transform -rotate-2 mt-8">
                  <Image
                    src="/images/business-6.jpg"
                    alt="Apartment Interior"
                    width={300}
                    height={250}
                    className="w-full h-48 object-cover rounded-2xl shadow-lg"
                  />
                </div>
              </div>
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 rotate-1">
                <div className="bg-white p-6 rounded-2xl shadow-xl border border-[#D4AF37]/20">
                  <div className="flex items-center space-x-3">
                    <div className="flex space-x-1">
                      {[...Array(4)].map((_, i) => (
                        <HiOutlineStar key={i} className="w-5 h-5 text-[#D4AF37] fill-current" />
                      ))}
                      <HiOutlineStar className="w-5 h-5 text-[#D4AF37]/40" />
                    </div>
                    <span className="font-semibold text-[#2C3E50]">4.3/5</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-8">
              <div className="transform -rotate-1">
                <h2 className="text-5xl font-bold text-white mb-6">
                  Trusted by
                  <span className="text-[#D4AF37]"> Residents</span>
                </h2>
                <p className="text-xl text-gray-300 leading-relaxed">
                  Our reputation as one of the best apartment buildings in Nikol comes from our unwavering commitment to resident satisfaction and quality living experiences.
                </p>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4 bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20">
                  <HiOutlineCheckCircle className="w-6 h-6 text-[#D4AF37] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-white mb-2">Recognized Excellence</h3>
                    <p className="text-gray-300">Acknowledged as 'one of the best apartment buildings in Nikol' by residents and property experts</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4 bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20">
                  <HiOutlineCheckCircle className="w-6 h-6 text-[#D4AF37] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-white mb-2">Professional Management</h3>
                    <p className="text-gray-300">Established presence with professional property management and broker network support</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4 bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20">
                  <HiOutlineCheckCircle className="w-6 h-6 text-[#D4AF37] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-white mb-2">Healthcare Convenience</h3>
                    <p className="text-gray-300">Prime location near Kanba Hospital providing medical convenience for all residents</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Future Section */}
      <section className="py-32 bg-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="transform rotate-1 space-y-12">
            <h2 className="text-5xl lg:text-6xl font-bold text-[#2C3E50]">
              Our Vision for
              <span className="block text-transparent bg-gradient-to-r from-[#D4AF37] to-[#F39C12] bg-clip-text">
                Tomorrow's Living
              </span>
            </h2>
            
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              We envision The Sun Imperial as more than just an apartment building – it's a cornerstone of Nikol's residential evolution, where modern families create lasting memories and build their futures in comfort and style.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
              <button className="px-8 py-4 bg-[#D4AF37] hover:bg-[#F39C12] text-black font-semibold rounded-2xl transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                View Available Apartments
              </button>
              <button className="px-8 py-4 border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black font-semibold rounded-2xl transform hover:scale-105 transition-all duration-300">
                Schedule Property Visit
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}