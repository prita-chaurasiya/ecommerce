import React, { useState } from 'react'
import { User, Mail, Phone, MapPin, Package, Heart, LogOut, Edit2, Camera } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useCart } from '../contexts/CartContext'

const ProfilePage = () => {
  const { user, logout } = useAuth()
  const { getCartCount } = useCart()
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState({
    name: user?.name || 'John Doe',
    email: user?.email || 'john@example.com',
    phone: '+91 98765 43210',
    address: '123, Main Street, Mumbai - 400001'
  })

  const orders = [
    { id: 'ORD001', date: '2024-01-15', total: 2499, status: 'Delivered', items: 2 },
    { id: 'ORD002', date: '2024-01-20', total: 1299, status: 'Shipped', items: 1 },
    { id: 'ORD003', date: '2024-01-25', total: 3598, status: 'Processing', items: 3 }
  ]

  const handleSave = () => {
    setIsEditing(false)
    // Save to localStorage or API
  }

  return (
    <div className="container-custom py-8 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm p-6 text-center">
            <div className="relative inline-block">
              <div className="w-24 h-24 rounded-full bg-gradient-to-r from-pink-500 to-orange-500 flex items-center justify-center mx-auto">
                <span className="text-3xl font-bold text-white">
                  {profile.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <button className="absolute bottom-0 right-0 bg-white rounded-full p-1 shadow-md">
                <Camera className="w-4 h-4 text-gray-600" />
              </button>
            </div>
            <h3 className="font-semibold text-lg mt-3">{profile.name}</h3>
            <p className="text-gray-500 text-sm">{profile.email}</p>
            
            <div className="mt-6 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Total Orders</span>
                <span className="font-semibold">{orders.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Cart Items</span>
                <span className="font-semibold">{getCartCount()}</span>
              </div>
            </div>
            
            <button
              onClick={logout}
              className="w-full mt-6 flex items-center justify-center gap-2 text-red-500 border border-red-200 py-2 rounded-lg hover:bg-red-50 transition"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Profile Info */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Profile Information</h2>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="flex items-center gap-2 text-pink-500 hover:text-pink-600"
              >
                <Edit2 className="w-4 h-4" />
                {isEditing ? 'Cancel' : 'Edit'}
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-gray-400" />
                {isEditing ? (
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:border-pink-400 focus:outline-none"
                  />
                ) : (
                  <span>{profile.name}</span>
                )}
              </div>
              
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-400" />
                {isEditing ? (
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:border-pink-400 focus:outline-none"
                  />
                ) : (
                  <span>{profile.email}</span>
                )}
              </div>
              
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gray-400" />
                {isEditing ? (
                  <input
                    type="tel"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:border-pink-400 focus:outline-none"
                  />
                ) : (
                  <span>{profile.phone}</span>
                )}
              </div>
              
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gray-400 mt-1" />
                {isEditing ? (
                  <textarea
                    value={profile.address}
                    onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                    rows="3"
                    className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:border-pink-400 focus:outline-none"
                  />
                ) : (
                  <span>{profile.address}</span>
                )}
              </div>
              
              {isEditing && (
                <button
                  onClick={handleSave}
                  className="bg-pink-500 text-white px-6 py-2 rounded-lg hover:bg-pink-600 transition"
                >
                  Save Changes
                </button>
              )}
            </div>
          </div>

          {/* Order History */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-bold mb-4">Order History</h2>
            
            <div className="space-y-3">
              {orders.map((order) => (
                <div key={order.id} className="border rounded-lg p-4 hover:shadow-md transition">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold">Order #{order.id}</p>
                      <p className="text-sm text-gray-500">{order.date}</p>
                      <p className="text-sm text-gray-600 mt-1">{order.items} items</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-pink-600">₹{order.total}</p>
                      <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium mt-1
                        ${order.status === 'Delivered' ? 'bg-green-100 text-green-600' : ''}
                        ${order.status === 'Shipped' ? 'bg-blue-100 text-blue-600' : ''}
                        ${order.status === 'Processing' ? 'bg-yellow-100 text-yellow-600' : ''}
                      `}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Wishlist */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-2 mb-4">
              <Heart className="w-5 h-5 text-pink-500" />
              <h2 className="text-xl font-bold">Wishlist</h2>
            </div>
            <p className="text-gray-500 text-center py-8">
              Your wishlist is empty. Start adding items you love!
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage