import React from "react";
import { useNavigate,Link } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../hooks/useauth";


const Register = () => {
  const Navigate = useNavigate();

  const [username, setusername] = useState("")
  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")
  const {loading,error,handleregister}=useAuth()
  const handlesubmit=async (e)=>{
    e.preventDefault()
    if(await handleregister({username,email,password})) Navigate("/")

  } 
  if(loading){
    return (<main><h1>Loading.....</h1></main>)
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl">
        
        <h1 className="text-4xl font-bold text-center text-white">
          Create Account
        </h1>

        <p className="text-center text-zinc-400 mt-2 mb-8">
          Join us and get started today 🚀
        </p>

        <form 
        onSubmit={handlesubmit}
        className="space-y-5">
          {/* Username */}
          <div>
            <label className="block text-zinc-300 mb-2 text-sm">
              Username
            </label>
            <input
            value={username}
            required
            onChange={(e)=>{setusername(e.target.value)}}

              type="text"
              placeholder="Enter username"
              className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-zinc-300 mb-2 text-sm">
              Email
            </label>
            <input
            value={email}
            required
            onChange={(e)=>{setemail(e.target.value)}}
              type="email"
              placeholder="Enter email"
              className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-zinc-300 mb-2 text-sm">
              Password
            </label>
            <input
            value={password}
            required
            onChange={(e)=>{setpassword(e.target.value)}}
              type="password"
              placeholder="Create password"
              className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {error && <p className="text-red-400 text-sm text-center">{error}</p>}

          {/* Register Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition duration-300"
          >
            Create Account
          </button>
        </form>

        <p className="text-center text-zinc-400 mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-400 hover:text-indigo-300 cursor-pointer">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;