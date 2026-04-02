export const API_BASE_URL = 'https://api.example.com'

export const categories = [
  { id: 1, name: 'Women', slug: 'women', icon: '👗', color: 'bg-pink-100' },
  { id: 2, name: 'Men', slug: 'men', icon: '👔', color: 'bg-blue-100' },
  { id: 3, name: 'Electronics', slug: 'electronics', icon: '📱', color: 'bg-green-100' },
  { id: 4, name: 'Footwear', slug: 'footwear', icon: '👟', color: 'bg-yellow-100' },
  { id: 5, name: 'Accessories', slug: 'accessories', icon: '💍', color: 'bg-purple-100' },
  { id: 6, name: 'Home & Living', slug: 'home-living', icon: '🏠', color: 'bg-orange-100' },
]

export const products = [
  { 
    id: 1, 
    name: "Floral Printed Kurta Set", 
    price: 1299, 
    originalPrice: 2599, 
    rating: 4.5, 
    reviews: 234, 
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=500&fit=crop", 
    category: "Women", 
    discount: 50, 
    isNew: true, 
    stock: 50 
  },
  { 
    id: 2, 
    name: "Men's Slim Fit Jeans", 
    price: 999, 
    originalPrice: 1999, 
    rating: 4.3, 
    reviews: 567, 
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=500&fit=crop", 
    category: "Men", 
    discount: 50, 
    isNew: false, 
    stock: 120 
  },
  { 
    id: 3, 
    name: "Women's Heels", 
    price: 1499, 
    originalPrice: 2999, 
    rating: 4.6, 
    reviews: 890, 
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=500&fit=crop", 
    category: "Women", 
    discount: 50, 
    isNew: true, 
    stock: 75 
  },
  { 
    id: 4, 
    name: "Smart Watch Pro", 
    price: 2499, 
    originalPrice: 4999, 
    rating: 4.4, 
    reviews: 432, 
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=500&fit=crop", 
    category: "Electronics", 
    discount: 50, 
    isNew: false, 
    stock: 30 
  },
  { 
    id: 5, 
    name: "Men's T-shirt", 
    price: 599, 
    originalPrice: 1299, 
    rating: 4.7, 
    reviews: 1234, 
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop", 
    category: "Men", 
    discount: 54, 
    isNew: true, 
    stock: 200 
  },
  { 
    id: 6, 
    name: "Designer Saree", 
    price: 1899, 
    originalPrice: 3999, 
    rating: 4.8, 
    reviews: 678, 
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=500&fit=crop", 
    category: "Women", 
    discount: 53, 
    isNew: false, 
    stock: 45 
  },
  { 
    id: 7, 
    name: "Wireless Earbuds", 
    price: 1799, 
    originalPrice: 3999, 
    rating: 4.5, 
    reviews: 2100, 
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=500&fit=crop", 
    category: "Electronics", 
    discount: 55, 
    isNew: true, 
    stock: 150 
  },
  { 
    id: 8, 
    name: "Men's Sneakers", 
    price: 2299, 
    originalPrice: 4599, 
    rating: 4.6, 
    reviews: 456, 
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop", 
    category: "Footwear", 
    discount: 50, 
    isNew: false, 
    stock: 60 
  },
  { 
    id: 9, 
    name: "Leather Handbag", 
    price: 2299, 
    originalPrice: 4599, 
    rating: 4.6, 
    reviews: 456, 
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=500&fit=crop", 
    category: "Accessories", 
    discount: 50, 
    isNew: false, 
    stock: 60 
  },
  { 
    id: 10, 
    name: "LED TV 43 inch", 
    price: 24999, 
    originalPrice: 39999, 
    rating: 4.7, 
    reviews: 234, 
    image: "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=400&h=500&fit=crop", 
    category: "Electronics", 
    discount: 38, 
    isNew: true, 
    stock: 20 
  },
  { 
    id: 11, 
    name: "Running Shoes", 
    price: 1999, 
    originalPrice: 3999, 
    rating: 4.5, 
    reviews: 789, 
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop", 
    category: "Footwear", 
    discount: 50, 
    isNew: false, 
    stock: 100 
  },
  { 
    id: 12, 
    name: "Sunglasses", 
    price: 999, 
    originalPrice: 1999, 
    rating: 4.4, 
    reviews: 345, 
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=500&fit=crop", 
    category: "Accessories", 
    discount: 50, 
    isNew: true, 
    stock: 80 
  },
]

export const featuredProducts = products.slice(0, 8)

export const footerLinks = {
  company: ['About Us', 'Careers', 'Blog', 'Press', 'Contact Us'],
  support: ['Help Center', 'Returns', 'Shipping', 'Payment', 'FAQs'],
  legal: ['Privacy Policy', 'Terms of Service', 'Security', 'Cookie Policy'],
  social: ['Instagram', 'Facebook', 'Twitter', 'YouTube', 'LinkedIn']
}