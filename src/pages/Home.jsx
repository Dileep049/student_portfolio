import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaGraduationCap, FaRocket, FaTools, FaArrowRight, FaCode } from 'react-icons/fa'
import Hero from '../components/Hero'

const achievements = [
  {
    icon: FaRocket,
    title: '3 Live Applications Deployed',
    desc: 'Developed, optimized, and deployed 3 real-world applications on Render and Vercel hosting servers.',
  },
  {
    icon: FaCode,
    title: 'AI Recommendation Engines',
    desc: 'Successfully built and tested content-based filtering algorithms using Python and machine learning frameworks.',
  },
  {
    icon: FaGraduationCap,
    title: 'B.Sc AI & ML Student',
    desc: 'Pioneering knowledge in neural networks, statistical analysis, and modern web application development stacks.',
  },
]

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-24"
    >
      {/* Hero Section */}
      <Hero />

      {/* Highlights Section */}
      <section className="relative py-12">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full orb-purple -z-10 pointer-events-none" />
        
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-4"
          >
            Core Achievements & Highlights
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 max-w-xl mx-auto font-light"
          >
            A quick overview of my academic milestones and technological accomplishments.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {achievements.map((item, index) => {
            const IconComp = item.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-8 rounded-2xl border border-white/5 relative overflow-hidden group hover:scale-[1.02]"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-500/10 to-purple-500/10 flex items-center justify-center text-blue-400 mb-6 border border-blue-500/10 group-hover:from-blue-600 group-hover:to-purple-600 group-hover:text-white transition-all duration-300">
                  <IconComp className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-sm text-slate-400 font-light leading-relaxed">{item.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* Quick CTA Banner */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass p-8 md:p-12 rounded-3xl border border-white/5 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left"
      >
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-blue-600/10 to-purple-600/10 rounded-full blur-3xl -z-10 pointer-events-none" />
        
        <div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-3">
            Interested in working together?
          </h2>
          <p className="text-sm md:text-base text-slate-400 font-light max-w-lg">
            Let's build intelligent machine learning pipelines or create user-friendly full-stack web applications.
          </p>
        </div>

        <Link to="/contact">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 font-semibold text-white flex items-center gap-2 shadow-lg shadow-blue-500/20 hover:shadow-glow-purple transition-all duration-300 cursor-pointer"
          >
            Get In Touch <FaArrowRight className="w-4 h-4" />
          </motion.div>
        </Link>
      </motion.section>
    </motion.div>
  )
}
