import React, { useState } from "react";
import { useInterview } from "../hook/useinterview";

const NAV_ITEMS = [
  {
    id: "technical",
    label: "Technical Questions",
  },
  {
    id: "behavioral",
    label: "Behavioral Questions",
  },
  {
    id: "roadmap",
    label: "Preparation Plan",
  },
];

const QuestionCard = ({ question, index }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full p-5 flex items-start justify-between text-left"
      >
        <div className="flex gap-4">
          <span className="text-cyan-400 font-semibold shrink-0">
            Q{index + 1}
          </span>

          <p className="text-slate-200">{question}</p>
        </div>

        <span className="text-xl">{open ? "−" : "+"}</span>
      </button>

      {open && (
        <div className="px-5 pb-5 text-slate-400">
          Prepare this question in detail before the interview.
        </div>
      )}
    </div>
  );
};

export default function Interview() {
  const [activeNav, setactiveNav] = useState("technical");

  const { report, loading } = useInterview();

  if (loading || !report) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center text-white">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020617] text-white">
      <div className="max-w-7xl mx-auto p-6">

        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr_320px] gap-6">

          {/* LEFT SIDEBAR */}
          <aside className="bg-[#0f172a] border border-slate-800 rounded-3xl p-5 h-fit sticky top-6">
            <h3 className="text-lg font-semibold mb-6">
              Sections
            </h3>

            <div className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setactiveNav(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl transition ${
                    activeNav === item.id
                      ? "bg-cyan-500 text-black font-semibold"
                      : "bg-slate-900 hover:bg-slate-800"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </aside>

          {/* CENTER CONTENT */}
          <main className="space-y-6">

            <div className="bg-[#0f172a] border border-slate-800 rounded-3xl p-6">
              <h1 className="text-3xl font-bold">
                Interview Report
              </h1>

              <p className="text-slate-400 mt-2">
                {report.title}
              </p>
            </div>

            {activeNav === "technical" && (
              <div className="space-y-4">
                {report.technicalQuestion?.map((question, index) => (
                  <QuestionCard
                    key={index}
                    question={question}
                    index={index}
                  />
                ))}
              </div>
            )}

            {activeNav === "behavioral" && (
              <div className="space-y-4">
                {report.behavioralQuestion?.map((question, index) => (
                  <QuestionCard
                    key={index}
                    question={question}
                    index={index}
                  />
                ))}
              </div>
            )}

            {activeNav === "roadmap" && (
              <div className="space-y-4">
                {report.preparationPlan?.map((day, index) => (
                  <div
                    key={index}
                    className="bg-[#0f172a] border border-slate-800 rounded-2xl p-5"
                  >
                    <h3 className="font-semibold text-cyan-400 mb-3">
                      Day {index + 1}
                    </h3>

                    <p className="text-slate-300">
                      {day}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </main>

          {/* RIGHT SIDEBAR */}
          <aside className="space-y-6">

            <div className="bg-[#0f172a] border border-slate-800 rounded-3xl p-6">
              <p className="text-slate-400 mb-5 text-center">
                Match Score
              </p>

              <div className="w-36 h-36 rounded-full border-8 border-cyan-500 flex items-center justify-center mx-auto">
                <span className="text-4xl font-bold">
                  {report.matchscore}%
                </span>
              </div>
            </div>

            <div className="bg-[#0f172a] border border-slate-800 rounded-3xl p-6">
              <h3 className="font-semibold mb-4">
                Skill Gaps
              </h3>

              <div className="flex flex-wrap gap-2">
                {report.skillGap?.map((gap, index) => (
                  <span
                    key={index}
                    className="px-3 py-2 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-sm"
                  >
                    {gap}
                  </span>
                ))}
              </div>
            </div>

          </aside>
        </div>
      </div>
    </div>
  );
}