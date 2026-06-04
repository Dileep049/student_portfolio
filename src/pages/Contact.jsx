import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaPaperPlane, FaCheckCircle, FaSpinner } from 'react-icons/fa'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success

  const validate = () => {
    let tempErrors = {}
    if (!formData.name.trim()) tempErrors.name = 'Name is required'
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please provide a valid email'
    }
    if (!formData.subject.trim()) tempErrors.subject = 'Subject is required'
    if (!formData.message.trim()) tempErrors.message = 'Message is required'
    setErrors(tempErrors)
    return Object.keys(tempErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    setStatus('submitting')
    // Simulate submission
    setTimeout(() => {
      setStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
    }, 2000)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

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
          Contact Me
        </h1>
        <p className="text-slate-400 font-light text-base md:text-lg max-w-2xl leading-relaxed">
          Let's connect! Reach out to discuss machine learning applications, backend APIs, or web collaboration projects.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        
        {/* Left Side: Contact Cards */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6 h-full">
          
          {/* Email Info Card */}
          <motion.a
            whileHover={{ scale: 1.02 }}
            href="mailto:chintaladileep968@gmail.com"
            className="glass p-6 rounded-2xl border border-white/5 flex items-center gap-6 group hover:border-blue-500/25 transition-all"
          >
            <div className="w-14 h-14 rounded-xl bg-blue-500/10 text-blue-400 group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:text-white flex items-center justify-center border border-blue-500/10 group-hover:border-transparent transition-all duration-300">
              <FaEnvelope className="w-6 h-6" />
            </div>
            <div>
              <span className="block text-xs text-slate-500 uppercase tracking-widest font-semibold mb-1">
                Email Me
              </span>
              <span className="text-sm sm:text-base font-bold text-white group-hover:text-blue-400 transition-colors break-all">
                chintaladileep968@gmail.com
              </span>
            </div>
          </motion.a>

          {/* Phone Info Card */}
          <motion.a
            whileHover={{ scale: 1.02 }}
            href="tel:+919381887173"
            className="glass p-6 rounded-2xl border border-white/5 flex items-center gap-6 group hover:border-blue-500/25 transition-all"
          >
            <div className="w-14 h-14 rounded-xl bg-blue-500/10 text-blue-400 group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:text-white flex items-center justify-center border border-blue-500/10 group-hover:border-transparent transition-all duration-300">
              <FaPhoneAlt className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-xs text-slate-500 uppercase tracking-widest font-semibold mb-1">
                Call Me
              </span>
              <span className="text-sm sm:text-base font-bold text-white group-hover:text-blue-400 transition-colors">
                +91 9381887173
              </span>
            </div>
          </motion.a>

          {/* Location Info Card */}
          <div className="glass p-6 rounded-2xl border border-white/5 flex items-center gap-6 group h-full">
            <div className="w-14 h-14 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center border border-blue-500/10 shrink-0">
              <FaMapMarkerAlt className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-xs text-slate-500 uppercase tracking-widest font-semibold mb-1">
                Location
              </span>
              <span className="text-sm sm:text-base font-bold text-white leading-relaxed">
                Vijayawada, Andhra Pradesh, India
              </span>
            </div>
          </div>

        </div>

        {/* Right Side: Contact Form Card */}
        <div className="lg:col-span-7">
          <div className="glass p-8 md:p-10 rounded-3xl border border-white/5 h-full relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-blue-600/10 to-purple-600/10 rounded-full blur-3xl -z-10 pointer-events-none" />

            <h2 className="text-xl md:text-2xl font-bold text-white mb-6">Send a Message</h2>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-xs text-slate-400 font-semibold tracking-wider uppercase">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-slate-950/40 text-white placeholder-slate-600 border ${
                      errors.name ? 'border-red-500/50' : 'border-white/5'
                    } focus:outline-none focus:border-blue-500/50 transition-all font-light`}
                    placeholder="John Doe"
                    disabled={status === 'submitting'}
                  />
                  {errors.name && <span className="text-xs text-red-400 font-light">{errors.name}</span>}
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-xs text-slate-400 font-semibold tracking-wider uppercase">Your Email</label>
                  <input
                    type="text"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-slate-950/40 text-white placeholder-slate-600 border ${
                      errors.email ? 'border-red-500/50' : 'border-white/5'
                    } focus:outline-none focus:border-blue-500/50 transition-all font-light`}
                    placeholder="john@example.com"
                    disabled={status === 'submitting'}
                  />
                  {errors.email && <span className="text-xs text-red-400 font-light">{errors.email}</span>}
                </div>
              </div>

              {/* Subject */}
              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="text-xs text-slate-400 font-semibold tracking-wider uppercase">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl bg-slate-950/40 text-white placeholder-slate-600 border ${
                    errors.subject ? 'border-red-500/50' : 'border-white/5'
                  } focus:outline-none focus:border-blue-500/50 transition-all font-light`}
                  placeholder="Collaboration Request"
                  disabled={status === 'submitting'}
                />
                {errors.subject && <span className="text-xs text-red-400 font-light">{errors.subject}</span>}
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-xs text-slate-400 font-semibold tracking-wider uppercase">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl bg-slate-950/40 text-white placeholder-slate-600 border ${
                    errors.message ? 'border-red-500/50' : 'border-white/5'
                  } focus:outline-none focus:border-blue-500/50 transition-all font-light resize-none`}
                  placeholder="Tell me about your project..."
                  disabled={status === 'submitting'}
                />
                {errors.message && <span className="text-xs text-red-400 font-light">{errors.message}</span>}
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={status === 'submitting'}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold tracking-wider uppercase text-xs flex items-center justify-center gap-2 shadow-lg shadow-blue-500/10 hover:shadow-glow-purple disabled:opacity-50 transition-all focus:outline-none"
              >
                {status === 'submitting' ? (
                  <>
                    <FaSpinner className="animate-spin w-4 h-4" /> Sending Message...
                  </>
                ) : (
                  <>
                    <FaPaperPlane className="w-3.5 h-3.5" /> Send Message
                  </>
                )}
              </motion.button>
            </form>

            {/* Success Overlay Popups */}
            <AnimatePresence>
              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-[#080B11]/95 flex flex-col items-center justify-center text-center p-6"
                >
                  <motion.div
                    initial={{ scale: 0.5, y: 20 }}
                    animate={{ scale: 1, y: 0 }}
                    transition={{ type: 'spring', damping: 15 }}
                    className="space-y-4 max-w-sm"
                  >
                    <div className="w-16 h-16 rounded-full bg-green-500/10 text-green-400 border border-green-500/25 flex items-center justify-center mx-auto shadow-md">
                      <FaCheckCircle className="w-8 h-8 animate-bounce" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">Message Sent!</h3>
                    <p className="text-sm text-slate-400 font-light leading-relaxed">
                      Thank you for reaching out. I have received your message and will get back to you shortly!
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setStatus('idle')}
                      className="px-6 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold text-white border border-white/10 transition-all"
                    >
                      Send Another Message
                    </motion.button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>

      </div>
    </motion.div>
  )
}
