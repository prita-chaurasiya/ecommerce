import React from 'react'
import { Minus, Plus, Trash2 } from 'lucide-react'

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  const discount = Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)

  return (
    <div className="flex gap-4 bg-gray-50 rounded-xl p-3 animate-fade-in">
      <img
        src={item.image}
        alt={item.name}
        className="w-20 h-20 object-cover rounded-lg"
      />
      
      <div className="flex-1">
        <h4 className="font-semibold text-gray-800 text-sm line-clamp-2">{item.name}</h4>
        
        <div className="flex items-center gap-2 mt-1">
          <p className="text-pink-600 font-bold">₹{item.price}</p>
          {item.originalPrice && (
            <>
              <p className="text-xs text-gray-400 line-through">₹{item.originalPrice}</p>
              <span className="text-xs text-green-600 font-medium">{discount}% off</span>
            </>
          )}
        </div>
        
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-2 bg-white rounded-lg border border-gray-200">
            <button
              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
              className="p-1.5 hover:bg-gray-100 rounded-l-lg transition"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
            <button
              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
              className="p-1.5 hover:bg-gray-100 rounded-r-lg transition"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>
          
          <button
            onClick={() => onRemove(item.id)}
            className="text-red-500 hover:text-red-600 transition p-1"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default CartItem