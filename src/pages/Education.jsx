import React from 'react'
import { motion } from 'framer-motion'
import { FaGraduationCap, FaCalendarAlt, FaMapMarkerAlt, FaBook, FaBookOpen } from 'react-icons/fa'

const keyModules = [
  'Artificial Intelligence & Deep Learning Foundations',
  'Supervised and Unsupervised Machine Learning Models',
  'Advanced Data Analysis, Visualization, & Statistics',
  'Database Management Systems (SQL & MongoDB)',
  'Full Stack Development Methodologies (Flask / Node / React)',
  'Algorithms, Data Structures & Python Scripting',
]

export default function Education() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.5 }}
      className="space-y-16"
    >
      {/* Page Header */}
      <div className="text-center md:text-left">
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
          Education & Training
        </h1>
        <p className="text-slate-400 font-light text-base md:text-lg max-w-2xl leading-relaxed">
          My academic foundation in Artificial Intelligence, Machine Learning, and programming systems.
        </p>
      </div>

      {/* Main Institution Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass p-8 md:p-12 rounded-3xl border border-white/5 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-600/10 to-purple-600/10 rounded-full blur-3xl -z-10 pointer-events-none" />
        
        <div className="flex flex-col lg:flex-row justify-between items-start gap-8">
          {/* Degree and College info */}
          <div className="space-y-6 flex-grow">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-2">
              <FaGraduationCap className="w-3.5 h-3.5" /> B.Sc Undergraduate Degree
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl md:text-3xl font-extrabold text-white">
                B.Sc in Artificial Intelligence & Machine Learning
              </h2>
              <h3 className="text-lg md:text-xl text-slate-300 font-medium">
                Kakaraparti Bhavanarayana College
              </h3>
            </div>

            {/* Quick Metadata Info */}
            <div className="flex flex-wrap gap-6 text-sm text-slate-400 pt-2 font-light">
              <span className="flex items-center gap-2">
                <FaCalendarAlt className="text-blue-500" /> 2024 - Present
              </span>
              <span className="flex items-center gap-2">
                <FaMapMarkerAlt className="text-purple-500" /> Vijayawada, Andhra Pradesh, India
              </span>
            </div>
          </div>
        </div>

        {/* Core Syllabus Modules Grid */}
        <div className="mt-12 pt-12 border-t border-white/5 space-y-6">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <FaBookOpen className="text-blue-400" /> Key Academic Curriculum & Focus Areas
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {keyModules.map((module, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="flex items-start gap-3 p-4 bg-slate-950/20 rounded-xl border border-white/5"
              >
                <span className="p-2 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/15 flex items-center justify-center shrink-0 mt-0.5">
                  <FaBook className="w-3.5 h-3.5" />
                </span>
                <span className="text-sm text-slate-300 font-light leading-relaxed">
                  {module}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
