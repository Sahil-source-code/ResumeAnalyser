import React, { useState, useRef } from 'react'

import { useInterview } from '../hook/useinterview'
import { useNavigate } from 'react-router-dom'

const Home = () => {
   const { loading, generateReport,reports } = useInterview()
    const [ jobDescription, setJobDescription ] = useState("")
    const [ selfDescription, setselfDescription ] = useState("")
    const resumeInputRef = useRef()

  // const {loading,generateReport}=useInterview()

   const handleGenerateReport = async () => {
        const resumeFile = resumeInputRef.current.files[ 0 ]
        const data = await generateReport({ jobDescription, selfDescription, resumeFile })
        navigate(`/interview/${data._id}`)
    }

    if (loading) {
        return (
            <main className='loading-screen'>
                <h1>Loading your interview plan...</h1>
            </main>
        )
    }
  return (
    <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center px-6 py-10">
      <div className="w-full max-w-6xl bg-zinc-900 rounded-3xl shadow-2xl border border-zinc-800 grid md:grid-cols-2 overflow-hidden">
        
        {/* Left Side */}
        <div className="p-10 flex flex-col justify-center">
          <h1 className="text-4xl font-bold mb-4 leading-tight">
            AI Interview Report Generator
          </h1>

          <p className="text-zinc-400 mb-8">
            Upload your resume and provide details to generate a smart interview report.
          </p>

          <div className="space-y-6">
            
            {/* Resume Upload */}
            <div>
              <label className="block mb-2 text-sm font-medium text-zinc-300">
                Upload Resume
              </label>

              <input
              ref={resumeInputRef}
                type="file"
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 text-sm file:bg-indigo-600 file:text-white file:border-none file:px-4 file:py-2 file:rounded-lg file:cursor-pointer hover:file:bg-indigo-500"
              />
            </div>

            {/* Self Description */}
            <div>
              <label className="block mb-2 text-sm font-medium text-zinc-300">
                Self Description
              </label>

              <textarea
              onChange={(e)=>{setselfDescription(e.target.value)}}
                rows="5"
                placeholder="Tell about yourself..."
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-4 outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
              ></textarea>
            </div>

            {/* Job Description */}
            <div>
              <label className="block mb-2 text-sm font-medium text-zinc-300">
                Job Description
              </label>

              <textarea
              onChange={(e)=>setJobDescription(e.target.value)}
                rows="5"
                placeholder="Paste job description..."
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-4 outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
              ></textarea>
            </div>

            {/* Button */}
            <button 
            onClick={handleGenerateReport}
            className="w-full bg-indigo-600 hover:bg-indigo-500 transition-all duration-300 py-4 rounded-xl font-semibold text-lg shadow-lg">
              Generate Interview Report
            </button>
          </div>
        </div>

        {/* Right Side */}
        <div className="bg-linear-to-br from-indigo-600 via-purple-700 to-zinc-900 flex items-center justify-center p-10">
          <div className="text-center">
            <h2 className="text-5xl font-bold mb-6">
              Smart AI Analysis
            </h2>

            <p className="text-zinc-200 text-lg leading-relaxed max-w-md">
              Get personalized interview insights, strengths, weaknesses, and
              improvement suggestions instantly using AI.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;