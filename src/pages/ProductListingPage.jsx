import React, { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import ProductCard from '../components/common/ProductCard'
import { products, categories } from '../utils/constants'
import { ChevronLeft } from 'lucide-react'

const ProductListingPage = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [filteredProducts, setFilteredProducts] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const categoryParam = searchParams.get('category')
    const searchParam = searchParams.get('search')
    
    if (categoryParam) {
      const matchedCategory = categories.find(c => c.name.toLowerCase() === categoryParam)
      if (matchedCategory) {
        setSelectedCategory(matchedCategory.name)
      }
    }
    
    if (searchParam) {
      setSearchQuery(searchParam)
    }
  }, [searchParams])

  useEffect(() => {
    let filtered = [...products]
    
    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(p => p.category === selectedCategory)
    }
    
    // Filter by search
    if (searchQuery) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }
    
    setFilteredProducts(filtered)
  }, [selectedCategory, searchQuery])

  const handleCategoryChange = (category) => {
    setSelectedCategory(category)
    // Update URL without reload
    const newUrl = category === 'All' ? '/products' : `/products?category=${category.toLowerCase()}`
    navigate(newUrl)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-6">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-1 text-gray-500 hover:text-pink-500 mb-4"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Home
        </button>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          {selectedCategory === 'All' ? 'All Products' : `${selectedCategory} Collection`}
        </h1>
        <p className="text-gray-500 mt-1">
          Showing {filteredProducts.length} products
        </p>
      </div>
      
      {/* Categories Filter */}
      <div className="flex gap-3 overflow-x-auto pb-4 mb-6">
        {['All', ...categories.map(c => c.name)].map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategoryChange(cat)}
            className={`px-5 py-2 rounded-full border text-sm font-medium whitespace-nowrap transition-all duration-300
              ${selectedCategory === cat 
                ? 'bg-gradient-to-r from-pink-500 to-orange-500 text-white border-transparent shadow-lg' 
                : 'border-gray-200 hover:border-pink-400 hover:text-pink-500 bg-white'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-2xl">
          <p className="text-gray-500 mb-4">No products found in {selectedCategory} category</p>
          <button 
            onClick={() => handleCategoryChange('All')}
            className="text-pink-500 hover:text-pink-600 font-medium"
          >
            View all products →
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}

export default ProductListingPage