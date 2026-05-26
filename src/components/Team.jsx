'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const teamData = [
  {
    id: 1,
    name: 'Sarah Anderson',
    role: 'CEO & Founder',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
    linkedinUrl: 'https://linkedin.com',
    whatsappUrl: 'https://wa.me/1234567890',
    bio: 'Visionary leader with 15+ years in global education consulting. Sarah founded EduVisa to transform international student placement through innovation and personalized guidance.',
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Head of Operations',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    linkedinUrl: 'https://linkedin.com',
    whatsappUrl: 'https://wa.me/1234567890',
  },
  {
    id: 3,
    name: 'Emma Rodriguez',
    role: 'Lead Counsellor',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    linkedinUrl: 'https://linkedin.com',
    whatsappUrl: 'https://wa.me/1234567890',
  },
  {
    id: 4,
    name: 'James Wilson',
    role: 'University Relations Manager',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    linkedinUrl: 'https://linkedin.com',
    whatsappUrl: 'https://wa.me/1234567890',
  },
  {
    id: 5,
    name: 'Priya Sharma',
    role: 'Student Success Lead',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop',
    linkedinUrl: 'https://linkedin.com',
    whatsappUrl: 'https://wa.me/1234567890',
  },
]

// Reusable SVG Icons Component
const SocialIcons = ({ linkedin, whatsapp }) => (
  <div className="flex gap-3 pt-1">
    <motion.a
      href={linkedin}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.1, y: -2 }}
      whileTap={{ scale: 0.9 }}
      className="w-8 h-8 rounded-lg bg-[#0077B5] text-white flex items-center justify-center transition-all duration-300 shadow-md hover:shadow-[#0077B5]/30"
    >
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
      </svg>
    </motion.a>
    <motion.a
      href={whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.1, y: -2 }}
      whileTap={{ scale: 0.9 }}
      className="w-8 h-8 rounded-lg bg-[#25D366] text-white flex items-center justify-center transition-all duration-300 shadow-md hover:shadow-[#25D366]/30"
    >
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
        <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm5.88 14.05c-.24.68-1.43 1.24-1.93 1.32-.45.08-1.03.11-1.67-.1-2.58-1.02-4.24-3.64-4.37-3.81-.13-.17-1.06-1.41-1.06-2.69 0-1.28.66-1.92.9-2.18.24-.26.51-.32.68-.32.17 0 .34.01.49.02.16.01.37-.06.58.45.21.52.74 1.8.8 1.93.06.13.11.29.02.46-.08.17-.13.27-.26.43-.13.16-.28.36-.4.51-.13.15-.27.31-.11.59.16.27.72 1.19 1.54 1.92.14.12.26.2.39.24.41.13.79.11 1.09.07.33-.04 1.02-.42 1.16-.82.14-.41.14-.76.1-.83-.04-.08-.15-.12-.32-.21z"/>
      </svg>
    </motion.a>
  </div>
)

// Typing animation component
function TypingAnimation({ text, speed = 50 }) {
  const [displayedText, setDisplayedText] = useState('')
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (index < text.length) {
      const timer = setTimeout(() => {
        setDisplayedText((prev) => prev + text.charAt(index))
        setIndex(index + 1)
      }, speed)
      return () => clearTimeout(timer)
    } else {
      const resetTimer = setTimeout(() => {
        setDisplayedText('')
        setIndex(0)
      }, 3000)
      return () => clearTimeout(resetTimer)
    }
  }, [index, text, speed])

  return (
    <span className="inline">
      {displayedText}
      {displayedText.length < text.length && (
        <span className="animate-pulse text-orange-500 font-bold ml-0.5">|</span>
      )}
    </span>
  )
}

export default function Team() {
  const ceoData = teamData[0]
  const teamMembers = teamData.slice(1)

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-white text-gray-900 overflow-hidden">
      {/* Premium Orange Bright Ambient Glow */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-orange-100/50 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-amber-50/40 rounded-full blur-[150px]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-4 tracking-tight text-gray-900">
            Meet Our <span className="text-orange-500 bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">Leadership</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Expert advisors dedicated to your educational success and global growth.
          </p>
        </motion.div>

        {/* CEO Card - Featured Hero Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-24"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* CEO Image Side */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative h-[350px] sm:h-[400px] lg:h-[450px] flex items-center justify-center order-2 lg:order-1"
            >
              {/* Curved Background Card with Light Glassmorphism */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 bg-gradient-to-br from-gray-50 to-stone-100 rounded-3xl border border-gray-200 shadow-xl shadow-orange-500/5"
              />

              {/* CEO Image with Floating Dynamic Effect */}
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 w-64 h-72 sm:w-72 sm:h-80 md:w-80 md:h-96"
              >
                <div className="relative w-full h-full rounded-2xl overflow-hidden border-4 border-orange-500 shadow-2xl shadow-orange-500/10">
                  <img
                    src={ceoData.image}
                    alt={ceoData.name}
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                  {/* Subtle Gradient Mask */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
                </div>
              </motion.div>
            </motion.div>

            {/* CEO Info Side */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6 order-1 lg:order-2"
            >
              <div className="space-y-2">
                <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">{ceoData.name}</h3>
                <p className="text-xl text-orange-500 font-semibold tracking-wide uppercase text-sm">{ceoData.role}</p>
              </div>

              {/* Infinite Typing Bio Text */}
              <div className="bg-white/90 border border-gray-200 backdrop-blur-md rounded-2xl p-6 min-h-[120px] shadow-sm">
                <p className="text-base text-gray-700 leading-relaxed font-sans">
                  <TypingAnimation text={ceoData.bio} speed={40} />
                </p>
              </div>

              {/* CEO Social Icons */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500 mr-2">Connect via:</span>
                <SocialIcons linkedin={ceoData.linkedinUrl} whatsapp={ceoData.whatsappUrl} />
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Team Members Grid Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex items-center justify-between border-b border-gray-200 pb-4 mb-10">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Our Advisory <span className="text-orange-500">Team</span>
            </h3>
            <span className="text-xs text-orange-600 font-mono tracking-widest uppercase bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
              Experts
            </span>
          </div>

          {/* Configured Responsive Grid Match: xl:4, lg:3, sm:2, xs:1 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {teamMembers.map((member, idx) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                whileHover={{ y: -8 }}
                className="group relative"
              >
                {/* Main Card Frame (Curved & Bright Theme Finish) */}
                <div className="relative overflow-hidden rounded-2xl bg-gray-50 border border-gray-200 transition-all duration-300 group-hover:border-orange-500/50 group-hover:shadow-[0_10px_30px_rgba(249,115,22,0.08)]">
                  
                  {/* Image Frame Container */}
                  <div className="relative h-64 overflow-hidden bg-gray-100">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    {/* Shadow Layer for Image Depth */}
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-100/50 via-transparent to-transparent opacity-60"></div>
                  </div>

                  {/* Clean Content Area (White Background Accent Match Screen Reference) */}
                  <div className="relative p-5 bg-white text-gray-900">
                    <div className="min-h-[56px] mb-3">
                      <h4 className="text-lg font-bold text-gray-900 tracking-tight leading-snug group-hover:text-orange-600 transition-colors duration-300">
                        {member.name}
                      </h4>
                      <p className="text-xs text-gray-500 font-medium mt-0.5 line-clamp-1">
                        {member.role}
                      </p>
                    </div>

                    {/* Integrated Reference Bottom Badge Info */}
                    <div className="border-t border-gray-100 pt-3 mt-1 flex items-center justify-between">
                      <span className="text-[10px] font-semibold text-orange-600 bg-orange-50 px-2 py-0.5 rounded border border-orange-100 uppercase tracking-wider">
                        Certified
                      </span>
                      {/* Social Actions */}
                      <SocialIcons linkedin={member.linkedinUrl} whatsapp={member.whatsappUrl} />
                    </div>
                  </div>

                  {/* Card Subtle Outer Hover Light Effect */}
                  <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-orange-500/20 pointer-events-none transition-all duration-300"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}