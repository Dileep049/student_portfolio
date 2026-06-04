import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FaArrowRight, FaCode, FaBrain, FaPython } from 'react-icons/fa'
import dileepImg from '../assets/dileep.png'

const roles = [
  'AI & Machine Learning Student',
  'Python Developer',
  'Full Stack Developer',
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-[85vh] flex flex-col-reverse lg:flex-row items-center justify-between gap-12 py-12 lg:py-24">
      {/* Left Column: Text & CTAs */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="flex-1 text-left flex flex-col justify-center"
      >
        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-6 w-fit animate-pulse">
          <FaBrain className="w-3 h-3" /> Welcome to my Portfolio
        </span>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-4 font-sans leading-tight">
          Hi, I am <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 text-glow-blue">
            Chintala Dileep Kumar
          </span>
        </h1>

        {/* Roles Carousel */}
        <div className="h-10 sm:h-12 overflow-hidden mb-6 flex items-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={roleIndex}
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -24, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="text-lg sm:text-xl md:text-2xl font-medium text-slate-300 flex items-center gap-2"
            >
              {roleIndex === 0 && <FaBrain className="text-purple-400" />}
              {roleIndex === 1 && <FaPython className="text-blue-400" />}
              {roleIndex === 2 && <FaCode className="text-cyan-400" />}
              {roles[roleIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        <p className="text-base sm:text-lg text-slate-400 max-w-xl mb-10 leading-relaxed font-light">
          Building AI-Powered Solutions and Scalable Web Applications. Enthusiastic student explorer merging Machine Learning algorithms with modern web systems.
        </p>

        {/* Call to Actions */}
        <div className="flex flex-wrap gap-4">
          <Link to="/projects">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 font-semibold text-white flex items-center gap-2 shadow-lg shadow-blue-500/20 hover:shadow-glow-purple transition-all duration-300 cursor-pointer"
            >
              Explore Projects <FaArrowRight className="w-4 h-4" />
            </motion.div>
          </Link>
          <Link to="/contact">
            <motion.div
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.08)' }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-xl bg-white/5 border border-white/10 font-semibold text-white flex items-center gap-2 hover:border-white/20 transition-all duration-300 cursor-pointer"
            >
              Contact Me
            </motion.div>
          </Link>
        </div>
      </motion.div>

      {/* Right Column: Visual Photo Card with Premium Aesthetics */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="flex-1 w-full flex items-center justify-center"
      >
        <div className="relative w-full max-w-[340px] aspect-[4/5] rounded-3xl p-3 glass-card shadow-glass border border-white/5 hover:border-blue-500/25 group transition-all duration-500">
          {/* Decorative glowing gradient behind the image container */}
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 via-purple-600/10 to-cyan-500/10 rounded-3xl opacity-50 blur-xl pointer-events-none group-hover:scale-105 transition-transform duration-700 -z-10" />
          
          {/* Glowing back orb */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] rounded-full orb-purple opacity-20 blur-3xl pointer-events-none -z-20" />

          {/* User Image */}
          <motion.img
            src={dileepImg}
            alt="Chintala Dileep Kumar"
            className="w-full h-full object-cover rounded-2xl shadow-inner border border-white/5"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </motion.div>
    </section>
  )
}
