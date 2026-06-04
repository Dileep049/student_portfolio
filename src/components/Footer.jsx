import React from 'react'
import { Link } from 'react-router-dom'
import { FaGithub, FaEnvelope, FaMapMarkerAlt, FaTerminal } from 'react-icons/fa'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full border-t border-white/5 bg-[#080B11]/85 backdrop-blur-md py-12 px-4 z-25 relative">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* Left Side: Brand and short description */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-3">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold text-white">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white">
              <FaTerminal className="w-4 h-4" />
            </div>
            <span>Dileep<span className="text-blue-500">.</span>Dev</span>
          </Link>
          <p className="text-sm text-slate-500 max-w-xs font-light">
            Building AI-Powered solutions and scalable modern web platforms.
          </p>
        </div>

        {/* Center Side: Links */}
        <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-400">
          <Link to="/" className="hover:text-blue-400 transition-colors">Home</Link>
          <Link to="/about" className="hover:text-blue-400 transition-colors">About</Link>
          <Link to="/skills" className="hover:text-blue-400 transition-colors">Skills</Link>
          <Link to="/projects" className="hover:text-blue-400 transition-colors">Projects</Link>
          <Link to="/education" className="hover:text-blue-400 transition-colors">Education</Link>
          <Link to="/contact" className="hover:text-blue-400 transition-colors">Contact</Link>
        </div>

        {/* Right Side: Social links and info */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-slate-900 border border-white/5 hover:border-blue-500/30 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-all duration-300 shadow-sm"
            aria-label="GitHub"
          >
            <FaGithub className="w-5 h-5" />
          </a>
          <a
            href="mailto:chintaladileep968@gmail.com"
            className="w-10 h-10 rounded-full bg-slate-900 border border-white/5 hover:border-blue-500/30 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-all duration-300 shadow-sm"
            aria-label="Email"
          >
            <FaEnvelope className="w-5 h-5" />
          </a>
          <span
            className="w-10 h-10 rounded-full bg-slate-900 border border-white/5 flex items-center justify-center text-slate-400 select-none shadow-sm cursor-help"
            title="Vijayawada, Andhra Pradesh, India"
            aria-label="Location"
          >
            <FaMapMarkerAlt className="w-4 h-4" />
          </span>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-white/5 text-center">
        <p className="text-xs text-slate-600 font-light">
          &copy; {currentYear} Chintala Dileep Kumar. All rights reserved. Created with React & Tailwind.
        </p>
      </div>
    </footer>
  )
}
