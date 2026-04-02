import React, { useState, useEffect } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, Circle } from 'lucide-react'

const HeroBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  
  const slides = [
    {
      id: 1,
      title: "Biggest Fashion Sale",
      highlight: "Sale is Here!",
      description: "Get up to 70% off on latest collections. Limited time offer!",
      badge: "Summer Sale 2024",
      bgColor: "from-pink-500 via-rose-500 to-red-500",
      image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&h=500&fit=crop",
      buttonText: "Shop Now",
      discount: "70% OFF"
    },
    {
      id: 2,
      title: "Electronics Mega Sale",
      highlight: "Up to 60% Off",
      description: "Latest gadgets at unbelievable prices. Limited stock!",
      badge: "Tech Festival",
      bgColor: "from-purple-600 via-indigo-600 to-blue-600",
      image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&h=500&fit=crop",
      buttonText: "Explore Now",
      discount: "60% OFF"
    },
    {
      id: 3,
      title: "Winter Collection",
      highlight: "Fresh Arrivals",
      description: "Stay stylish this season with our new collection. Up to 50% off!",
      badge: "New Arrivals",
      bgColor: "from-cyan-500 via-teal-500 to-green-500",
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&h=500&fit=crop",
      buttonText: "Shop Collection",
      discount: "50% OFF"
    },
    {
      id: 4,
      title: "Footwear Carnival",
      highlight: "Buy 1 Get 1 Free",
      description: "Best deals on shoes, sneakers & more. Limited period offer!",
      badge: "Limited Offer",
      bgColor: "from-orange-500 via-amber-500 to-yellow-500",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=500&fit=crop",
      buttonText: "Grab Deal",
      discount: "BOGO"
    }
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="relative mt-6 overflow-hidden rounded-2xl shadow-2xl">
      {/* Main Slider Container */}
      <div className="relative h-[500px] md:h-[600px] overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-700 transform ${
              index === currentSlide
                ? 'translate-x-0 opacity-100'
                : index < currentSlide
                ? '-translate-x-full opacity-0'
                : 'translate-x-full opacity-0'
            }`}
          >
            <div className={`relative h-full bg-gradient-to-r ${slide.bgColor}`}>
              {/* Background Image with Overlay */}
              <div className="absolute inset-0">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover mix-blend-overlay opacity-20"
                />
              </div>
              
              {/* Content */}
              <div className="relative h-full flex items-center">
                <div className="container-custom py-12 md:py-16">
                  <div className="max-w-2xl">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-4">
                      <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                      </span>
                      <span className="text-white font-semibold text-sm uppercase tracking-wide">
                        {slide.badge}
                      </span>
                    </div>
                    
                    {/* Discount Badge */}
                    <div className="inline-block bg-yellow-400 text-gray-900 font-bold px-4 py-2 rounded-full mb-4 shadow-lg">
                      🔥 {slide.discount}
                    </div>
                    
                    {/* Title */}
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white mt-2 leading-tight">
                      {slide.title} <br />
                      <span className="bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent">
                        {slide.highlight}
                      </span>
                    </h1>
                    
                    {/* Description */}
                    <p className="text-white/90 mt-4 text-lg max-w-md">
                      {slide.description}
                    </p>
                    
                    {/* Button */}
                    <button className="mt-8 bg-white text-gray-900 px-8 py-3 rounded-full font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-2 group">
                      {slide.buttonText} 
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute right-0 top-0 w-64 h-64 bg-white rounded-full blur-3xl opacity-10"></div>
              <div className="absolute left-0 bottom-0 w-96 h-96 bg-yellow-300 rounded-full blur-3xl opacity-10"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/40 text-white p-2 rounded-full transition-all duration-300 hover:scale-110"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/40 text-white p-2 rounded-full transition-all duration-300 hover:scale-110"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`transition-all duration-300 ${
              index === currentSlide
                ? 'w-8 h-2 bg-white rounded-full'
                : 'w-2 h-2 bg-white/50 rounded-full hover:bg-white/75'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

export default HeroBanner