import React from 'react'
import { motion } from 'framer-motion'
import { FaCode, FaBrain, FaLaptopCode, FaServer, FaDatabase, FaCogs } from 'react-icons/fa'

const iconMap = {
  programming: FaCode,
  aiml: FaBrain,
  frontend: FaLaptopCode,
  backend: FaServer,
  databases: FaDatabase,
  tools: FaCogs,
}

export default function SkillCard({ category, index }) {
  const { title, iconType, items } = category
  const IconComponent = iconMap[iconType] || FaCode

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card p-6 rounded-2xl border border-white/5 relative overflow-hidden group h-full flex flex-col"
    >
      {/* Decorative top hover light element */}
      <div className="absolute top-[-50%] left-[-50%] w-48 h-48 bg-gradient-to-tr from-blue-500/10 to-purple-500/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />

      {/* Category Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-500/10 to-purple-500/10 group-hover:from-blue-600 group-hover:to-purple-600 flex items-center justify-center text-blue-400 group-hover:text-white border border-blue-500/20 group-hover:border-transparent transition-all duration-300 shadow-sm">
          <IconComponent className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-bold text-white tracking-wide">{title}</h3>
      </div>

      {/* Skills list */}
      <ul className="flex flex-col gap-3 flex-grow">
        {items.map((skill, idx) => (
          <li
            key={idx}
            className="flex items-center justify-between text-sm text-slate-300 font-light bg-slate-950/20 px-3.5 py-2.5 rounded-lg border border-white/5 group-hover:border-white/10 transition-all duration-300"
          >
            <span>{skill}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-glow-blue" />
          </li>
        ))}
      </ul>
    </motion.div>
  )
}
