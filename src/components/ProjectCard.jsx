import React from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

export default function ProjectCard({ project, index }) {
  const { title, description, tech, githubUrl = '#', demoUrl = '#' } = project

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card flex flex-col justify-between p-6 rounded-2xl border border-white/5 relative overflow-hidden group h-full"
    >
      {/* Decorative top hover light element */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-purple-500/0 to-cyan-500/0 group-hover:from-blue-500/5 group-hover:to-purple-500/5 transition-all duration-500 -z-10" />

      <div>
        {/* Project Header Title */}
        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">
          {title}
        </h3>

        {/* Project Description */}
        <p className="text-sm text-slate-400 mb-6 leading-relaxed font-light">
          {description}
        </p>
      </div>

      {/* Footer Details: Tech badges and Actions */}
      <div>
        <div className="flex flex-wrap gap-2 mb-6">
          {tech.map((tag) => (
            <span
              key={tag}
              className="text-[11px] px-2.5 py-1 rounded-md bg-blue-500/10 text-blue-300 font-medium border border-blue-500/25 tracking-wide shadow-sm"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 pt-4 border-t border-white/5">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 px-3.5 py-2 rounded-lg border border-white/5 transition-all"
          >
            <FaGithub className="w-4 h-4" /> Code
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 px-3.5 py-2 rounded-lg shadow-md hover:shadow-glow-blue transition-all"
          >
            <FaExternalLinkAlt className="w-3.5 h-3.5" /> Live Demo
          </motion.a>
        </div>
      </div>
    </motion.div>
  )
}
