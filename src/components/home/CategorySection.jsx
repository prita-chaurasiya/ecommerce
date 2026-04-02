import React from 'react'
import { useNavigate } from 'react-router-dom'
import { categories } from '../../utils/constants'

const CategorySection = ({ onCategoryClick }) => {
  const navigate = useNavigate()

  const handleCategoryClick = (category) => {
    if (onCategoryClick) {
      onCategoryClick(category)
    } else {
      // Navigate to products page with category filter
      navigate(`/products?category=${category.name.toLowerCase()}`)
    }
  }

  return (
    <div className="my-12">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl md:text-3xl font-bold">Shop by Category</h2>
        <button 
          onClick={() => navigate('/products')}
          className="text-pink-500 hover:text-pink-600 font-medium"
        >
          View All →
        </button>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => handleCategoryClick(category)}
            className="group text-center transition-transform hover:scale-105"
          >
            <div className={`${category.color} rounded-2xl p-6 mb-3 transition-all duration-300 group-hover:shadow-lg`}>
              <span className="text-4xl">{category.icon}</span>
            </div>
            <p className="font-medium text-gray-700 group-hover:text-pink-500 transition">
              {category.name}
            </p>
          </button>
        ))}
      </div>
    </div>
  )
}

export default CategorySection