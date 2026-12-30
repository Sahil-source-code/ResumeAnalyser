import React, { useState, useRef } from 'react'

import { useInterview } from '../hook/useinterview'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../auth/hooks/useauth'

const Home = () => {
    const { loading, error, generateReport, Reports } = useInterview()
    const { handlelogout } = useAuth()
    const navigate = useNavigate()
    const [ jobDescription, setJobDescription ] = useState("")
    const [ selfDescription, setselfDescription ] = useState("")
    const [ resumeFile, setResumeFile ] = useState(null)
    const resumeInputRef = useRef()

    const handleGenerateReport = async () => {
        const data = await generateReport({ jobDescription, selfDescription, resumeFile })
        if (data) navigate(`/interview/${data._id}`)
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
                accept="application/pdf"
                onChange={(e)=>setResumeFile(e.target.files[0] || null)}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 text-sm file:bg-indigo-600 file:text-white file:border-none file:px-4 file:py-2 file:rounded-lg file:cursor-pointer hover:file:bg-indigo-500"
              />
              {resumeFile && (
                <p className="mt-2 text-xs text-zinc-400">Selected: {resumeFile.name} (PDF, max 4MB)</p>
              )}
            </div>

            {/* Self Description */}
            <div>
              <label className="block mb-2 text-sm font-medium text-zinc-300">
                Self Description
              </label>

              <textarea
              value={selfDescription}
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
              value={jobDescription}
              onChange={(e)=>setJobDescription(e.target.value)}
                rows="5"
                placeholder="Paste job description..."
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-4 outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
              ></textarea>
            </div>

            {error && <p className="text-red-400 text-sm">{error}</p>}

            {/* Button */}
            <button 
            onClick={handleGenerateReport}
            className="w-full bg-indigo-600 hover:bg-indigo-500 transition-all duration-300 py-4 rounded-xl font-semibold text-lg shadow-lg">
              Generate Interview Report
            </button>

            {/* Recent Reports */}
            {Reports.length > 0 && (
              <div>
                <h2 className="mb-2 text-sm font-medium text-zinc-300">Recent Reports</h2>
                <ul className="space-y-2 max-h-48 overflow-y-auto">
                  {Reports.map((item) => (
                    <li key={item._id}>
                      <Link
                        to={`/interview/${item._id}`}
                        className="flex justify-between gap-4 bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-sm hover:border-indigo-500"
                      >
                        <span>{item.title}</span>
                        <span className="text-zinc-400 shrink-0">{item.matchscore}%</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <button onClick={handlelogout} className="text-sm text-zinc-400 hover:text-white">
              Logout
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