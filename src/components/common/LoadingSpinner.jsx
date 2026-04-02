import React from 'react'

const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center py-12">
      <div className="relative">
        <div className="w-12 h-12 border-4 border-pink-200 rounded-full animate-spin"></div>
        <div className="w-12 h-12 border-4 border-pink-500 rounded-full animate-spin absolute top-0 left-0 border-t-transparent"></div>
      </div>
    </div>
  )
}

export default LoadingSpinner