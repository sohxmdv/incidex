import { useState } from 'react'
import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center px-6">
      <div className="text-center max-w-3xl">
        <span className="px-4 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-sm font-medium">
          Enterprise Incident Management Platform
        </span>

        <h1 className="mt-6 text-6xl md:text-7xl font-extrabold tracking-tight">
          Incid<span className="text-blue-500">ex</span>
        </h1>

        <p className="mt-5 text-2xl font-semibold text-gray-200">
          From Report to Resolution.
        </p>

        <p className="mt-6 text-lg text-gray-400 leading-8">
          A modern platform for reporting, tracking, assigning, and resolving
          incidents efficiently with secure authentication, analytics, and
          real-time workflow management.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button className="rounded-xl bg-blue-600 px-7 py-3 font-semibold transition hover:bg-blue-700">
            Get Started
          </button>

          <button className="rounded-xl border border-gray-700 px-7 py-3 font-semibold transition hover:bg-slate-800">
            Learn More
          </button>
        </div>

        <div className="mt-12 flex justify-center gap-6 text-sm text-gray-500 flex-wrap">
          <span>⚡ MERN Stack</span>
          <span>🔐 JWT Authentication</span>
          <span>🛡️ RBAC</span>
          <span>📊 Analytics Dashboard</span>
        </div>
      </div>
    </div>
  );
}

export default App;