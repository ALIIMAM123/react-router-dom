import React from "react";

const Login = () => {
  return (
    <div className="bg-black text-white min-h-screen flex items-center justify-center px-4 sm:px-6">
      <div className="login-wrapper w-full max-w-[400px] bg-gray-900/60 backdrop-blur-md border border-gray-700 rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-xl">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl font-semibold text-center mb-2">Sign In</h1>
        <p className="text-gray-400 text-sm text-center mb-4">
          Please login to your account
        </p>

        {/* Email */}
        <input
          type="text"
          placeholder="Enter Email"
          name="email"
          className="w-full border border-gray-600 bg-transparent text-white placeholder-gray-400 p-3 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Enter Your Password"
          className="w-full border border-gray-600 bg-transparent text-white placeholder-gray-400 p-3 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Button */}
        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold p-3 rounded-md transition-all duration-200">
          Login
        </button>

        {/* Footer Links */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-gray-400 mt-4">
          <a href="#" className="hover:text-blue-400 transition">
            Forgot Password?
          </a>
          <a href="#" className="hover:text-blue-400 transition">
            Create Account
          </a>
        </div>
      </div>
    </div>
  );
};

export default Login;
