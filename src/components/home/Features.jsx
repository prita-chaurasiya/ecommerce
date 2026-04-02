import React from 'react'
import { Truck, Shield, RefreshCw, Headphones, CreditCard, Gift } from 'lucide-react'

const features = [
  {
    id: 1,
    icon: Truck,
    title: 'Free Shipping',
    description: 'On orders above ₹999',
    color: 'bg-blue-100',
    iconColor: 'text-blue-600'
  },
  {
    id: 2,
    icon: Shield,
    title: 'Secure Payment',
    description: '100% secure transactions',
    color: 'bg-green-100',
    iconColor: 'text-green-600'
  },
  {
    id: 3,
    icon: RefreshCw,
    title: 'Easy Returns',
    description: '30 days return policy',
    color: 'bg-purple-100',
    iconColor: 'text-purple-600'
  },
  {
    id: 4,
    icon: Headphones,
    title: '24/7 Support',
    description: 'Dedicated customer care',
    color: 'bg-orange-100',
    iconColor: 'text-orange-600'
  },
  {
    id: 5,
    icon: CreditCard,
    title: 'COD Available',
    description: 'Pay on delivery',
    color: 'bg-pink-100',
    iconColor: 'text-pink-600'
  },
  {
    id: 6,
    icon: Gift,
    title: 'Rewards',
    description: 'Exciting offers & coupons',
    color: 'bg-yellow-100',
    iconColor: 'text-yellow-600'
  }
]

const Features = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 py-8">
      {features.map((feature) => (
        <div
          key={feature.id}
          className="text-center p-4 rounded-xl bg-white shadow-sm hover:shadow-md transition-all duration-300 group"
        >
          <div className={`${feature.color} w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
            <feature.icon className={`w-6 h-6 ${feature.iconColor}`} />
          </div>
          <h4 className="font-semibold text-sm text-gray-800">{feature.title}</h4>
          <p className="text-xs text-gray-500 mt-1">{feature.description}</p>
        </div>
      ))}
    </div>
  )
}

export default Features