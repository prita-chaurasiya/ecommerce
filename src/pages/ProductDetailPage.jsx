import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Star, Heart, ShoppingBag, Truck, Shield, RefreshCw, Minus, Plus, ChevronLeft } from 'lucide-react'
import { useCart } from '../contexts/CartContext'
import { useAuth } from '../contexts/AuthContext'
import LoadingSpinner from '../components/common/LoadingSpinner'
import { products } from '../utils/constants'

const ProductDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [selectedSize, setSelectedSize] = useState('M')
  const [selectedColor, setSelectedColor] = useState('Red')
  const [isWishlisted, setIsWishlisted] = useState(false)
  
  const { addToCart } = useCart()
  const { user } = useAuth()

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
  const colors = ['Red', 'Blue', 'Green', 'Black', 'White']
  const images = [
    product?.image,
    'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600',
    'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600'
  ]

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const found = products.find(p => p.id === parseInt(id))
      if (found) {
        setProduct(found)
      }
      setLoading(false)
    }, 500)
  }, [id])

  const handleAddToCart = () => {
    if (!user) {
      alert('Please login to add items to cart')
      return
    }
    addToCart(product, quantity)
  }

  const discount = product ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0

  if (loading) {
    return <LoadingSpinner />
  }

  if (!product) {
    return (
      <div className="container-custom py-12 text-center">
        <p className="text-gray-500">Product not found</p>
        <button onClick={() => navigate('/products')} className="mt-4 text-pink-500">
          Continue Shopping
        </button>
      </div>
    )
  }

  return (
    <div className="container-custom py-8 animate-fade-in">
      {/* Breadcrumb */}
      <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-gray-500 hover:text-pink-500 mb-6">
        <ChevronLeft className="w-4 h-4" />
        Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="bg-gray-100 rounded-2xl overflow-hidden">
            <img src={product.image} alt={product.name} className="w-full h-auto object-cover" />
          </div>
          <div className="grid grid-cols-3 gap-4">
            {images.map((img, idx) => (
              <div key={idx} className="bg-gray-100 rounded-xl overflow-hidden cursor-pointer hover:opacity-75 transition">
                <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-24 object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">{product.name}</h1>
          
          {/* Rating */}
          <div className="flex items-center gap-2 mt-2">
            <div className="flex items-center">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="font-medium ml-1">{product.rating}</span>
            </div>
            <span className="text-gray-400">|</span>
            <span className="text-gray-500 text-sm">{product.reviews} reviews</span>
          </div>

          {/* Price */}
          <div className="mt-4">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold text-pink-600">₹{product.price}</span>
              <span className="text-gray-400 line-through">₹{product.originalPrice}</span>
              <span className="bg-pink-100 text-pink-600 px-2 py-0.5 rounded-full text-sm font-semibold">
                {discount}% OFF
              </span>
            </div>
            <p className="text-green-600 text-sm mt-1">Inclusive of all taxes</p>
          </div>

          {/* Size Selection */}
          <div className="mt-6">
            <h3 className="font-semibold mb-3">Select Size</h3>
            <div className="flex flex-wrap gap-3">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-12 h-12 rounded-full border-2 font-medium transition
                    ${selectedSize === size 
                      ? 'border-pink-500 bg-pink-50 text-pink-600' 
                      : 'border-gray-200 hover:border-pink-300'}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Color Selection */}
          <div className="mt-6">
            <h3 className="font-semibold mb-3">Select Color</h3>
            <div className="flex flex-wrap gap-3">
              {colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`px-4 py-2 rounded-full border-2 transition
                    ${selectedColor === color 
                      ? 'border-pink-500 bg-pink-50 text-pink-600' 
                      : 'border-gray-200 hover:border-pink-300'}`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mt-6">
            <h3 className="font-semibold mb-3">Quantity</h3>
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-gray-200 rounded-full">
                <button
                  onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                  className="p-2 hover:bg-gray-100 rounded-l-full transition"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 hover:bg-gray-100 rounded-r-full transition"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <p className="text-gray-500 text-sm">{product.stock || 50} pieces available</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 mt-8">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-gray-900 text-white py-3 rounded-xl font-semibold hover:bg-pink-500 transition flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-5 h-5" />
              Add to Cart
            </button>
            <button
              onClick={() => setIsWishlisted(!isWishlisted)}
              className="px-6 py-3 border-2 border-gray-200 rounded-xl hover:border-pink-500 transition group"
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-pink-500 text-pink-500' : 'text-gray-400 group-hover:text-pink-500'}`} />
            </button>
          </div>

          {/* Delivery Info */}
          <div className="mt-8 p-4 bg-gray-50 rounded-xl space-y-3">
            <div className="flex items-center gap-3">
              <Truck className="w-5 h-5 text-gray-600" />
              <div>
                <p className="font-medium text-sm">Free Delivery</p>
                <p className="text-xs text-gray-500">Enter pincode for delivery date</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-gray-600" />
              <div>
                <p className="font-medium text-sm">1 Year Warranty</p>
                <p className="text-xs text-gray-500">Manufacturer warranty included</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <RefreshCw className="w-5 h-5 text-gray-600" />
              <div>
                <p className="font-medium text-sm">Easy Returns</p>
                <p className="text-xs text-gray-500">30 days return policy</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Description */}
      <div className="mt-12">
        <h3 className="text-xl font-bold mb-4">Product Details</h3>
        <div className="bg-gray-50 rounded-xl p-6">
          <p className="text-gray-600 leading-relaxed">
            This beautiful {product.name} is crafted with premium quality materials. 
            Perfect for any occasion, this piece combines style and comfort effortlessly. 
            The design is inspired by contemporary fashion trends while maintaining traditional elegance.
          </p>
          <ul className="mt-4 space-y-2">
            <li className="text-sm text-gray-600">✓ Premium quality fabric</li>
            <li className="text-sm text-gray-600">✓ Comfortable fit</li>
            <li className="text-sm text-gray-600">✓ Easy to maintain</li>
            <li className="text-sm text-gray-600">✓ Available in multiple sizes and colors</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default ProductDetailPage