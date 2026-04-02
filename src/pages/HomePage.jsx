import React, { useState, useEffect } from 'react'
import HeroBanner from '../components/home/HeroBanner'
import CategorySection from '../components/home/CategorySection'
import Features from '../components/home/Features'
import ProductCard from '../components/common/ProductCard'
import { products, categories } from '../utils/constants'
import { X } from 'lucide-react'

const HomePage = () => {
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [filteredProducts, setFilteredProducts] = useState([])
  const [showCategoryProducts, setShowCategoryProducts] = useState(false)
  const [timeLeft, setTimeLeft] = useState({
    hours: 12,
    minutes: 30,
    seconds: 45
  })

  useEffect(() => {
    setFeaturedProducts(products.slice(0, 8))
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const handleCategoryClick = (category) => {
    if (category.name === 'All') {
      setFilteredProducts(products)
    } else {
      const filtered = products.filter(p => p.category === category.name)
      setFilteredProducts(filtered)
    }
    setSelectedCategory(category)
    setShowCategoryProducts(true)
    // Scroll to products section
    setTimeout(() => {
      document.getElementById('category-products')?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      })
    }, 100)
  }

  const closeCategoryProducts = () => {
    setShowCategoryProducts(false)
    setSelectedCategory(null)
    setFilteredProducts([])
  }

  return (
    <div className="min-h-screen">
      <HeroBanner />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CategorySection onCategoryClick={handleCategoryClick} />
        <Features />
        
        {/* Category Products Section */}
        {showCategoryProducts && (
          <div id="category-products" className="my-12 animate-fade-in">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
                  {selectedCategory?.name} Collection
                </h2>
                <p className="text-gray-500 mt-1">
                  Showing {filteredProducts.length} products
                </p>
              </div>
              <button
                onClick={closeCategoryProducts}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-full transition"
              >
                <X className="w-4 h-4" />
                Close
              </button>
            </div>
            
            {filteredProducts.length === 0 ? (
              <div className="text-center py-12 bg-gray-50 rounded-2xl">
                <p className="text-gray-500">No products found in this category</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        )}
        
        {/* Trending Products */}
        <div className="my-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Trending Now 🔥</h2>
            <a href="/products" className="text-pink-500 hover:text-pink-600 font-medium">
              View All →
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>

        {/* Deal of the Day */}
        <div className="my-12 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-3xl p-8 md:p-12 text-center shadow-2xl">
          <span className="inline-block bg-white/20 backdrop-blur-sm text-white text-sm uppercase tracking-wider px-4 py-1 rounded-full mb-4">
            Limited Time Offer
          </span>
          <h3 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Deal of the Day! 🔥
          </h3>
          <p className="text-white/90 text-lg mb-8">
            Get 60% off on all electronics
          </p>
          
          <div className="flex justify-center gap-4 md:gap-8 mb-8">
            <div className="text-center">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-6 py-4 min-w-[100px]">
                <span className="text-3xl md:text-5xl font-bold text-white">{String(timeLeft.hours).padStart(2, '0')}</span>
                <span className="text-white text-sm block mt-1">Hours</span>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-6 py-4 min-w-[100px]">
                <span className="text-3xl md:text-5xl font-bold text-white">{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span className="text-white text-sm block mt-1">Mins</span>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-6 py-4 min-w-[100px]">
                <span className="text-3xl md:text-5xl font-bold text-white">{String(timeLeft.seconds).padStart(2, '0')}</span>
                <span className="text-white text-sm block mt-1">Secs</span>
              </div>
            </div>
          </div>
          
          <button className="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300">
            Grab the Deal 🎯
          </button>
        </div>
      </div>
    </div>
  )
}

export default HomePage