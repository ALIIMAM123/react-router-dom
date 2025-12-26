import React from "react";

const Welcome = () => {
  return (
    <div className="relative bg-black text-white min-h-screen flex items-center justify-center overflow-hidden">
      {/* ✅ Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1585386959984-a41552231693?auto=format&fit=crop&w=1950&q=80')",
        }}
      ></div>

      {/* ✅ Overlay (for better text visibility) */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* ✅ Content Section */}
      <div className="relative z-10 text-center px-6 sm:px-12">
        <h1 className="text-4xl sm:text-6xl font-bold mb-4 animate-fadeInUp">
          My Ecommerce Web App
        </h1>

        <p className="text-lg sm:text-xl text-gray-300 mb-8 animate-fadeInSlow">
          Shop Smart. Shop Stylish. <br /> <span className="text-blue-400">Sb se aacha!</span>
        </p>

        <button
          className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-full font-semibold text-white shadow-lg transform hover:scale-105 transition-all duration-300"
        >
          Explore Now
        </button>
      </div>

      {/* ✅ Floating Animated Shapes (for modern look) */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-blue-500 rounded-full opacity-20 animate-bounce-slow"></div>
      <div className="absolute bottom-16 right-16 w-24 h-24 bg-purple-500 rounded-full opacity-20 animate-pulse-slow"></div>
    </div>
  );
};

export default Welcome;
