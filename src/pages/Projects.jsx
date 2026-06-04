import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ProjectCard from '../components/ProjectCard'

const projectsData = [
  {
    title: 'Leave Management System',
    description: 'Complete leave management platform for students and administrators featuring leave application submission, tracking, instant approvals, and structured MySQL database integration.',
    tech: ['Python', 'Flask', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    categories: ['web'],
    githubUrl: 'https://github.com',
    demoUrl: 'https://render.com',
  },
  {
    title: 'Movie Recommendation System',
    description: 'AI-powered movie recommendation system designed using content-based filtering algorithms, mathematical cosine similarity matching, and machine learning models.',
    tech: ['Python', 'Streamlit', 'Pandas', 'Scikit-Learn'],
    categories: ['ai'],
    githubUrl: 'https://github.com',
    demoUrl: 'https://streamlit.io',
  },
  {
    title: 'Air Dosa AI Platform',
    description: 'Modern, fully responsive web application with interactive chatbot APIs, advanced web integrations, and sleek CSS overlays.',
    tech: ['HTML', 'CSS', 'JavaScript', 'AI Integration'],
    categories: ['web', 'ai'],
    githubUrl: 'https://github.com',
    demoUrl: 'https://vercel.app',
  },
]

export default function Projects() {
  const [filter, setFilter] = useState('all')

  const filteredProjects = projectsData.filter((project) => {
    if (filter === 'all') return true
    return project.categories.includes(filter)
  })

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.5 }}
      className="space-y-16"
    >
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="text-center md:text-left">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            Projects Portfolio
          </h1>
          <p className="text-slate-400 font-light text-base md:text-lg max-w-xl leading-relaxed">
            A selective collection of applications and models, deployed live and built using cutting-edge stacks.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex justify-center md:justify-end gap-2 bg-slate-900/40 p-1.5 rounded-xl border border-white/5 w-fit mx-auto md:mx-0">
          {['all', 'ai', 'web'].map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-300 focus:outline-none ${
                filter === category
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {category === 'all' && 'All Projects'}
              {category === 'ai' && 'AI / ML'}
              {category === 'web' && 'Web Dev'}
            </button>
          ))}
        </div>
      </div>

      {/* Grid List with Animations */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
            >
              <ProjectCard project={project} index={index} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  )
}
