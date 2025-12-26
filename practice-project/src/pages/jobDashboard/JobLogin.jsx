import React, { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {useDispatch} from "react-redux"
import { loginUser } from "../../features/auth/authAction";

const JobLogin = () => {
  const [userDetails, setUserDetails] = useState({
  username: "mor_2314",
  password: "83r5^_"
});

  const [error, setError] = useState({});

  const navigate = useNavigate();
  const dispatch = useDispatch()

  const handleChange = (e) => {
    setUserDetails((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleValidation = (userDetails) => {
    let err = {};
    const { username, password } = userDetails || {};
    // const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    // const regexPassword =
    //   /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
      // const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const regexPassword =/^(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/

    if (!username) {
      err["username"] = "Email is required";
    } 
    // else if (!regexEmail.test(username)) {
    //   err["username"] = "Please Enter a valid Email";
    // }
    if (!password) {
      err["password"] = "Password is required";
    } 
    // else if (!regexPassword.test(password)) {
    //   err["password"] =
    //     "Password must be at least 8 characters long, include uppercase, lowercase, number, and special character";
    // }
    setError(err);
    return err;
  };

  useEffect(() => {
  const token = localStorage.getItem("jobToken");
  if (token) {
    navigate("/dashboard", { replace: true });
  }
}, [navigate]);





  const handleSubmitForm = async(e) => {
    e.preventDefault();
    console.log(userDetails);
    const err = handleValidation(userDetails);
    
    if (Object.keys(err).length === 0) {
      console.log('testt')
        const response = await dispatch(loginUser(userDetails)).unwrap();
        if(!response?.token){
          navigate('/login',)
        }
           navigate("/dashboard",{replace:true});
    } else {
      console.log("Error , ", err);
    }
  };
  return (
    <div className="bg-black text-white min-h-screen flex items-center justify-center px-4 sm:px-6">
      <form
        onSubmit={handleSubmitForm}
        className={`login-wrapper w-full max-w-[400px] bg-gray-900/60 backdrop-blur-md border border-gray-700 rounded-2xl p-6 sm:p-8 flex flex-col ${
          Object.keys(error).length ? "gap-2" : "gap-8"
        } shadow-xl`}
      >
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl font-semibold text-center mb-2">
          Sign In
        </h1>
        <p className="text-gray-400 text-sm text-center mb-4">
          Please login to your account
        </p>

        {/* Email */}
        <input
          type="text"
          placeholder="Enter Email"
          name="username"
          value={userDetails.username}
          className="w-full border border-gray-600 bg-transparent text-white placeholder-gray-400 p-3 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
          onChange={(e) => handleChange(e)}
        />
        {error.username && (
          <p className="text-red-800 font-medium">{error.username}</p>
        )}
        {/* Password */}
        <input
          type="password"
          placeholder="Enter Your Password"
          name="password"
          value={userDetails.password}
          className="w-full border border-gray-600 bg-transparent text-white placeholder-gray-400 p-3 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
          onChange={(e) => handleChange(e)}
        />
        {error.password && (
          <span className="text-red-800 font-medium">{error.password}</span>
        )}
        {/* Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold p-3 rounded-md transition-all duration-200"
        >
          Login
        </button>

        {/* Footer Links */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-gray-400 mt-4">
          <a href="#" className="hover:text-blue-400 transition">
            Forgot Password ?
          </a>
          <a href="#" className="hover:text-blue-400 transition">
            Create Account
          </a>
        </div>
      </form>
    </div>
  );
};

export default JobLogin;
