import React from 'react'
import { motion } from 'framer-motion'
import SkillCard from '../components/SkillCard'

const skillCategories = [
  {
    title: 'Programming',
    iconType: 'programming',
    items: ['Python', 'SQL'],
  },
  {
    title: 'AI / Machine Learning',
    iconType: 'aiml',
    items: ['TensorFlow', 'Scikit-Learn', 'Pandas', 'NumPy'],
  },
  {
    title: 'Frontend Development',
    iconType: 'frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS'],
  },
  {
    title: 'Backend Development',
    iconType: 'backend',
    items: ['Flask', 'Node.js', 'Streamlit'],
  },
  {
    title: 'Databases',
    iconType: 'databases',
    items: ['MySQL', 'MongoDB', 'Supabase'],
  },
  {
    title: 'Tools & DevOps',
    iconType: 'tools',
    items: ['GitHub', 'VS Code', 'Render', 'Vercel'],
  },
]

export default function Skills() {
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
          Skills & Tech Stack
        </h1>
        <p className="text-slate-400 font-light text-base md:text-lg max-w-2xl leading-relaxed">
          My primary technologies and languages grouped by categories, reflecting my background in AIML and full-stack integration.
        </p>
      </div>

      {/* Grid of Skill Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skillCategories.map((category, index) => (
          <SkillCard
            key={category.title}
            category={category}
            index={index}
          />
        ))}
      </div>
    </motion.div>
  )
}
