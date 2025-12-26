import React from 'react'

const ProductCard = (props) => {
    const {products} = props;
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-semibold text-center mb-8 text-gray-800">
        Product List
      </h1>

      {/* ✅ Flexbox container — not grid */}
      <div className="flex flex-wrap justify-center gap-6">
        {products.map((item, i) => (
          <div
            key={i}
            className="
              flex flex-col items-center bg-white rounded-xl shadow-lg overflow-hidden 
              w-full sm:w-[48%] lg:w-[30%] 
              hover:scale-105 hover:shadow-2xl transition-transform duration-200
            "
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-60 object-contain p-4 bg-gray-50"
            />

            <div className="p-4 flex flex-col items-start text-left w-full">
              <h2 className="text-lg font-semibold text-gray-800 line-clamp-2">
                {item.title}
              </h2>
              <p className="text-sm text-gray-500 mb-2 capitalize">
                {item.category}
              </p>

              <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                {item.description}
              </p>

              <div className="flex justify-between items-center w-full mt-auto">
                <span className="text-blue-600 font-bold text-lg">
                  ${item.price}
                </span>
                <span className="text-yellow-500 text-sm font-medium">
                  ⭐ {item.rating.rate} ({item.rating.count})
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProductCard