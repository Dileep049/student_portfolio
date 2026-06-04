import React from 'react'
import { motion } from 'framer-motion'
import { FaGraduationCap, FaAward, FaUniversity, FaQuoteLeft } from 'react-icons/fa'

const stats = [
  { value: '3', label: 'Applications Deployed' },
  { value: 'AIML', label: 'Specialization' },
  { value: 'Render/Vercel', label: 'Hosting Knowledge' },
  { value: 'Python/SQL', label: 'Primary Language' },
]

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.5 }}
      className="space-y-16"
    >
      {/* Header Title */}
      <div className="text-center md:text-left">
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
          About Me
        </h1>
        <p className="text-slate-400 font-light text-base md:text-lg max-w-2xl leading-relaxed">
          Enthusiastic Artificial Intelligence & Machine Learning explorer blending data systems with modern web applications.
        </p>
      </div>

      {/* Main Bio Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Side: Text Details */}
        <div className="lg:col-span-7 space-y-6">
          <div className="glass p-8 rounded-2xl border border-white/5 relative overflow-hidden">
            <FaQuoteLeft className="absolute top-6 left-6 text-blue-500/10 w-12 h-12 pointer-events-none" />
            <p className="text-slate-300 font-light text-base md:text-lg leading-relaxed pt-6">
              Enthusiastic Artificial Intelligence and Machine Learning student with strong knowledge in Python, SQL, Machine Learning, Data Analysis, and Full Stack Web Development. Experienced in developing and deploying real-world web applications using modern technologies.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">What I Aim For</h3>
            <p className="text-slate-400 text-sm md:text-base font-light leading-relaxed">
              My goal is to simplify complex human issues by building AI-powered software products. I love mapping algorithmic models to beautiful front-end designs, creating a cohesive, high-performance solution.
            </p>
          </div>
        </div>

        {/* Right Side: Grid of statistics/highlights */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass p-6 rounded-2xl border border-white/5 text-center flex flex-col justify-center h-40 hover:border-blue-500/25 transition-all duration-300"
            >
              <span className="block text-2xl sm:text-3xl font-extrabold text-blue-400 mb-2 font-mono">
                {stat.value}
              </span>
              <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Education Timeline Highlight */}
      <section className="space-y-8 pt-8">
        <h2 className="text-2xl md:text-3xl font-bold text-white text-center md:text-left">
          Academic Timeline
        </h2>
        
        <div className="relative border-l border-white/10 ml-4 md:ml-6 pl-8 md:pl-10 py-2 space-y-12">
          {/* Active timeline pulse */}
          <div className="absolute top-0 left-[-1.5px] w-[3px] h-full bg-gradient-to-b from-blue-500 to-purple-600" />

          {/* Timeline node */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Timeline icon */}
            <span className="absolute left-[-46px] md:left-[-50px] top-0 w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white border-4 border-[#080B11]">
              <FaUniversity className="w-3.5 h-3.5" />
            </span>
            
            <div className="glass p-6 md:p-8 rounded-2xl border border-white/5 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-white flex items-center gap-2">
                    Kakaraparti Bhavanarayana College
                  </h3>
                  <p className="text-sm text-slate-400 flex items-center gap-1.5 font-light">
                    <FaGraduationCap className="text-blue-400" /> B.Sc Artificial Intelligence & Machine Learning
                  </p>
                </div>
                <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20 w-fit">
                  2024 - Present
                </span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed font-light">
                Acquiring deep foundational and practical expertise in Data Science, Neural Networks, Database Systems (MySQL/MongoDB), and Python-based Full Stack development.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  )
}
