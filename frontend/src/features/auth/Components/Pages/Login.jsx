import React from "react";
import { useState } from "react";
import { useNavigate,Link } from "react-router-dom";
import { useAuth } from "../../hooks/useauth";
const LoginPage = () => {
  const navigate=useNavigate()
  const {loading,error,handlelogin}=useAuth()
  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")
  const handlesubmit=async (e)=>{
    e.preventDefault()

    if(await handlelogin({email,password})) navigate('/')
  }
  if(loading){
    return (<main><h1>Loading</h1></main>)
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-950 via-gray-900 to-black px-4">
      <div className="w-full max-w-md bg-gray-900/80 backdrop-blur-lg border border-gray-800 rounded-3xl p-8 shadow-2xl">
        
        <h1 className="text-4xl font-bold text-center text-white mb-2">
          Welcome Back 👋
        </h1>

        <p className="text-center text-gray-400 mb-8">
          Sign in to continue
        </p>

        <form  onSubmit={handlesubmit} className="space-y-5">
          
        

          {/* Email */}
          <div>
            <label className="block text-gray-300 mb-2 text-sm">
              Email Address
            </label>
            <input
            value={email}
            required
            onChange={(e)=>{setemail(e.target.value)}}
              type="email"
              placeholder="Enter your email"
              className="w-full bg-gray-800 border border-gray-700 text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-300 mb-2 text-sm">
              Password
            </label>
            <input
            value={password}
            required
            onChange={(e)=>{setpassword(e.target.value)}}
              type="password"
              placeholder="Enter your password"
              className="w-full bg-gray-800 border border-gray-700 text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          {error && <p className="text-red-400 text-sm text-center">{error}</p>}

          <button
            type="submit"
            className="w-full bg-violet-600 hover:bg-violet-700 text-white py-3 rounded-xl font-semibold transition-all duration-300"
          >
            Sign In
          </button>
        </form>

        <div className="my-6 flex items-center">
          <div className="flex-1 border-t border-gray-700"></div>
          <span className="px-3 text-gray-500 text-sm">OR</span>
          <div className="flex-1 border-t border-gray-700"></div>
        </div>

       

        <p className="text-center text-gray-400 mt-6">
          Don't have an account?{" "}
          <Link to="/register" className="text-violet-400 cursor-pointer hover:text-violet-300">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;