'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { HiOutlineSparkles, HiOutlineBolt, HiOutlineHeart, HiOutlineArrowRight } from 'react-icons/hi2'

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedImage, setSelectedImage] = useState(null)
  const [constructionProgress, setConstructionProgress] = useState(87)

  const categories = [
    { id: 'all', name: 'All Photos', count: 10 },
    { id: 'exteriors', name: 'Building Exteriors', count: 3 },
    { id: 'interiors', name: 'Apartment Interiors', count: 4 },
    { id: 'amenities', name: 'Amenities', count: 2 },
    { id: 'progress', name: 'Construction Progress', count: 1 }
  ]

  const galleryImages = [
    { id: 1, src: '/images/business-1.jpg', category: 'exteriors', title: 'Sun Imperial Main Facade', description: 'Elegant architectural design with golden hour lighting' },
    { id: 2, src: '/images/business-2.jpg', category: 'interiors', title: 'Premium Living Room', description: 'Spacious living areas with modern finishes' },
    { id: 3, src: '/images/business-3.jpg', category: 'exteriors', title: 'Building Night View', description: 'Stunning night illumination showcasing architectural details' },
    { id: 4, src: '/images/business-4.jpg', category: 'interiors', title: 'Master Bedroom Suite', description: 'Luxurious bedroom with premium fixtures' },
    { id: 5, src: '/images/business-5.jpg', category: 'amenities', title: 'Community Facilities', description: 'Shared spaces designed for resident comfort' },
    { id: 6, src: '/images/business-6.jpg', category: 'interiors', title: 'Modern Kitchen', description: 'Contemporary kitchen with quality appliances' },
    { id: 7, src: '/images/business-7.jpg', category: 'exteriors', title: 'Entrance Lobby', description: 'Welcoming entrance with professional design' },
    { id: 8, src: '/images/business-8.jpg', category: 'interiors', title: 'Bathroom Suite', description: 'Premium bathroom finishes and fixtures' },
    { id: 9, src: '/images/business-9.jpg', category: 'amenities', title: 'Rooftop Area', description: 'Exclusive rooftop facilities for residents' },
    { id: 10, src: '/images/business-10.jpg', category: 'progress', title: 'Construction Milestone', description: 'Latest construction progress updates' }
  ]

  const filteredImages = selectedCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory)

  const constructionMilestones = [
    { phase: 'Foundation & Structure', completion: 100, date: 'Completed' },
    { phase: 'Exterior Work', completion: 95, date: 'Near Completion' },
    { phase: 'Interior Finishing', completion: 80, date: 'In Progress' },
    { phase: 'Amenities Installation', completion: 70, date: 'Ongoing' },
    { phase: 'Final Touches', completion: 45, date: 'Upcoming' }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setConstructionProgress(prev => Math.min(prev + 0.1, 90))
    }, 100)
    return () => clearInterval(interval)
  }, [])

  return (
    <main className="pt-16 lg:pt-20">
      {/* Hero Section with Diagonal Layout */}
      <section className="relative min-h-[70vh] bg-gradient-to-br from-[#2C3E50] via-gray-800 to-black overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#D4AF37]/10 to-transparent transform -skew-y-3 origin-top-left"></div>
        <div className="absolute top-20 right-20 w-96 h-96 bg-[#D4AF37]/20 rounded-full blur-3xl"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 transform lg:-skew-y-1">
              <div className="inline-flex items-center px-6 py-3 bg-[#D4AF37]/20 backdrop-blur-sm rounded-full border border-[#D4AF37]/30">
                <HiOutlineSparkles className="h-5 w-5 text-[#D4AF37] mr-2" />
                <span className="text-white font-medium">Visual Experience</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight">
                Gallery
                <span className="block text-[#D4AF37] text-4xl lg:text-5xl font-light italic">& Progress</span>
              </h1>
              
              <p className="text-xl text-gray-300 leading-relaxed max-w-lg">
                Explore the architectural excellence and premium finishes that make The Sun Imperial one of the best apartment buildings in Nikol.
              </p>
              
              <div className="flex items-center gap-4 pt-4">
                <button 
                  onClick={() => setSelectedCategory('progress')}
                  className="bg-[#D4AF37] text-black px-8 py-4 rounded-2xl font-semibold hover:bg-[#F39C12] transition-all duration-300 hover:transform hover:scale-105 shadow-lg shadow-[#D4AF37]/20"
                >
                  View Construction Progress
                </button>
              </div>
            </div>
            
            <div className="relative transform lg:skew-y-1">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-6">
                  <div className="relative h-48 rounded-2xl overflow-hidden group">
                    <Image
                      src="/images/business-1.jpg"
                      alt="Sun Imperial Exterior"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#D4AF37]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <div className="relative h-32 rounded-2xl overflow-hidden group">
                    <Image
                      src="/images/business-3.jpg"
                      alt="Building Night View"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                </div>
                <div className="space-y-6 pt-12">
                  <div className="relative h-32 rounded-2xl overflow-hidden group">
                    <Image
                      src="/images/business-2.jpg"
                      alt="Premium Interior"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="relative h-48 rounded-2xl overflow-hidden group">
                    <Image
                      src="/images/business-4.jpg"
                      alt="Luxury Living"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2C3E50]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/20'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="pb-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredImages.map((image, index) => (
              <div
                key={image.id}
                className={`relative group cursor-pointer ${
                  index % 4 === 0 ? 'lg:col-span-2 lg:row-span-2' : ''
                }`}
                onClick={() => setSelectedImage(image)}
              >
                <div className={`relative overflow-hidden rounded-2xl ${
                  index % 4 === 0 ? 'h-96 lg:h-full' : 'h-64'
                }`}>
                  <Image
                    src={image.src}
                    alt={image.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-xl font-bold mb-2">{image.title}</h3>
                    <p className="text-gray-200 text-sm">{image.description}</p>
                  </div>
                  
                  <div className="absolute top-4 right-4 w-10 h-10 bg-[#D4AF37] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <HiOutlineArrowRight className="h-5 w-5 text-black" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Construction Progress Tracker */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-6 py-3 bg-[#D4AF37]/10 rounded-full border border-[#D4AF37]/20 mb-6">
              <HiOutlineBolt className="h-5 w-5 text-[#D4AF37] mr-2" />
              <span className="text-[#2C3E50] font-medium">Live Updates</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-[#2C3E50] mb-6">
              Construction Progress
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Track the latest developments at The Sun Imperial with real-time construction milestones and completion updates.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="bg-white p-8 rounded-3xl shadow-lg">
                <div className="text-center mb-8">
                  <div className="text-6xl font-bold text-[#D4AF37] mb-2">
                    {Math.round(constructionProgress)}%
                  </div>
                  <p className="text-[#2C3E50] font-semibold text-lg">Overall Completion</p>
                </div>
                
                <div className="w-full bg-gray-200 rounded-full h-3 mb-6">
                  <div 
                    className="bg-gradient-to-r from-[#D4AF37] to-[#F39C12] h-3 rounded-full transition-all duration-1000"
                    style={{ width: `${constructionProgress}%` }}
                  ></div>
                </div>
                
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Started</span>
                  <span>Completion Expected Q2 2024</span>
                </div>
              </div>

              <div className="space-y-4">
                {constructionMilestones.map((milestone, index) => (
                  <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="font-semibold text-[#2C3E50]">{milestone.phase}</h3>
                      <span className="text-[#D4AF37] font-bold">{milestone.completion}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                      <div 
                        className="bg-[#D4AF37] h-2 rounded-full transition-all duration-500"
                        style={{ width: `${milestone.completion}%` }}
                      ></div>
                    </div>
                    <p className="text-sm text-gray-500">{milestone.date}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -top-8 -right-8 w-32 h-32 bg-[#D4AF37]/10 rounded-full blur-2xl"></div>
              <div className="relative h-96 rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/business-10.jpg"
                  alt="Construction Progress"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C3E50]/70 to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <h3 className="text-2xl font-bold mb-2">Latest Progress Update</h3>
                  <p className="text-gray-200 mb-4">Exterior work nearing completion with interior finishing in full swing.</p>
                  <div className="inline-flex items-center text-[#D4AF37] font-semibold">
                    <HiOutlineSparkles className="h-5 w-5 mr-2" />
                    Updated Daily
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Virtual Tour Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-[#2C3E50] mb-6">
              Virtual Apartment Tours
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience our premium apartments with 360-degree virtual tours. See every detail from the comfort of your home.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-3xl border border-gray-100 hover:shadow-xl transition-all duration-300 group">
              <div className="relative h-48 rounded-2xl overflow-hidden mb-6">
                <Image
                  src="/images/business-2.jpg"
                  alt="2BHK Virtual Tour"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#D4AF37]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-white text-center">
                    <HiOutlineSparkles className="h-12 w-12 mx-auto mb-2" />
                    <p className="font-semibold">Start 360° Tour</p>
                  </div>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-[#2C3E50] mb-3">2BHK Premium Apartment</h3>
              <p className="text-gray-600 mb-6">Explore our spacious 2-bedroom apartment with modern amenities and premium finishes.</p>
              <button className="bg-[#D4AF37] text-black px-6 py-3 rounded-2xl font-semibold hover:bg-[#F39C12] transition-colors duration-300 flex items-center">
                Start Virtual Tour <HiOutlineArrowRight className="ml-2 h-5 w-5" />
              </button>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-3xl border border-gray-100 hover:shadow-xl transition-all duration-300 group">
              <div className="relative h-48 rounded-2xl overflow-hidden mb-6">
                <Image
                  src="/images/business-4.jpg"
                  alt="3BHK Virtual Tour"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C3E50]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-white text-center">
                    <HiOutlineHeart className="h-12 w-12 mx-auto mb-2" />
                    <p className="font-semibold">Start 360° Tour</p>
                  </div>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-[#2C3E50] mb-3">3BHK Luxury Suite</h3>
              <p className="text-gray-600 mb-6">Step into luxury with our 3-bedroom suite featuring master bedroom and premium amenities.</p>
              <button className="bg-[#D4AF37] text-black px-6 py-3 rounded-2xl font-semibold hover:bg-[#F39C12] transition-colors duration-300 flex items-center">
                Start Virtual Tour <HiOutlineArrowRight className="ml-2 h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-[#2C3E50] to-gray-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#D4AF37]/10 to-transparent transform skew-y-2 origin-bottom-right"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#D4AF37]/20 rounded-full blur-3xl transform translate-x-1/2 translate-y-1/2"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Experience Premium Living?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Schedule your private tour of The Sun Imperial and discover why we're recognized as one of the best apartment buildings in Nikol.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-[#D4AF37] text-black px-8 py-4 rounded-2xl font-bold text-lg hover:bg-[#F39C12] transition-all duration-300 hover:transform hover:scale-105 shadow-lg shadow-[#D4AF37]/20">
              Schedule Property Visit
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-[#2C3E50] transition-all duration-300">
              View Available Apartments
            </button>
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh] w-full">
            <Image
              src={selectedImage.src}
              alt={selectedImage.title}
              width={1200}
              height={800}
              className="w-full h-auto object-contain rounded-2xl"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8 rounded-b-2xl">
              <h3 className="text-2xl font-bold text-white mb-2">{selectedImage.title}</h3>
              <p className="text-gray-300">{selectedImage.description}</p>
            </div>
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors duration-200"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </main>
  )
}