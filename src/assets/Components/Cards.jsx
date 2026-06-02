import React from 'react'

const Cards = () => {
  return (
    <div className="max-w-sm rounded-2xl overflow-hidden shadow-lg border bg-white p-4 hover:shadow-xl transition duration-300">
      
      {/* Product Image */}
      <img
        src="/logo.png"
        alt="Product"
        className="w-full h-48 object-cover rounded-xl"
      />

      {/* Product Details */}
      <div className="mt-4">
        <h2 className="text-xl font-bold">Wireless Headphones</h2>
        <p className="text-gray-500 text-sm mt-1">
          High-quality sound with noise cancellation.
        </p>

        {/* Price */}
        <div className="flex items-center justify-between mt-4">
          <span className="text-2xl font-bold text-blue-600">
            $99
          </span>

          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default Cards
