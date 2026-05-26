"use client";

import { motion } from "framer-motion";

// Mock partner university data
const partnerUniversities = [
  { id: 1, name: "University of Wolverhampton", logo: "/logo/logo-1.webp" },
  { id: 2, name: "De Montfort University", logo: "/logo/logo-2.webp" },
  { id: 3, name: "University of Bedfordshire", logo: "/logo/logo-3.webp" },
  { id: 4, name: "University of Gloucestershire", logo: "/logo/logo-4.webp" },
  { id: 5, name: "StudyGroup", logo: "/logo/logo-5.webp" },
  { id: 6, name: "International Business Academy", logo: "/logo/logo-6.webp" },
  {
    id: 7,
    name: "Canterbury Christ Church University",
    logo: "/logo/logo-7.webp",
  },
  { id: 8, name: "University of Debrecen", logo: "/logo/logo-8.webp" },
  { id: 9, name: "University of Roehampton London", logo: "/logo/logo-9.webp" },
  { id: 10, name: "University of Tasmania", logo: "/logo/logo-10.webp" },
  { id: 11, name: "Ravensbourne University", logo: "/logo/logo-11.webp" },
  { id: 12, name: "ICHM", logo: "/logo/logo-12.webp" },
];

export default function PartnerSection() {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-white text-black overflow-hidden">
      {/* Background Subtle Ambient Glow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[20%] left-[-10%] w-[400px] h-[400px] bg-orange-100/40 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Responsive Grid Setup: Left side Grid on desktop, Right side Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* LEFT SIDE: University Logos Grid (Takes 7 columns on Desktop) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 lg:col-span-7 order-2 lg:order-1">
            {partnerUniversities.map((uni, index) => (
              <motion.div
                key={uni.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{
                  scale: 1.05,
                  boxShadow:
                    "0 10px 25px -5px rgba(249, 115, 22, 0.12), 0 8px 10px -6px rgba(249, 115, 22, 0.12)",
                }}
                className="relative flex items-center justify-center p-4 bg-white rounded-2xl border border-gray-100 h-24 transition-all duration-300 group hover:border-orange-500/40 overflow-hidden"
              >
                {/* FIXED: Removed all grayscale/opacity classes. Always stays in full original color. */}
                <img
                  src={uni.logo}
                  alt={uni.name}
                  className="max-w-[85%] max-h-[85%] w-auto h-auto object-contain transform-gpu transition-transform duration-300 group-hover:scale-102"
                  loading="lazy"
                />

                {/* Tooltip/Label on hover */}
                <div className="absolute -bottom-2 bg-black text-white text-[10px] px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 group-hover:bottom-2 transition-all duration-300 pointer-events-none z-20 whitespace-nowrap hidden sm:block">
                  {uni.name}
                </div>
              </motion.div>
            ))}
          </div>

          {/* RIGHT SIDE: Text Content (Takes 5 columns on Desktop) */}
          <div className="space-y-6 lg:col-span-5 order-1 lg:order-2 text-left">
            {/* Custom Styled Tag */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5"
            >
              <span className="text-xs font-bold tracking-widest uppercase bg-orange-500/10 text-orange-600 px-4 py-1.5 rounded-full border border-orange-500/20">
                our partners
              </span>
            </motion.div>

            {/* Main Heading with Orange/Black color combination */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 leading-tight"
            >
              Some Top Ranked <br />
              Global{" "}
              <span className="text-orange-500 relative inline-block">
                Universities
                <span className="absolute left-0 bottom-1 w-full h-[4px] bg-orange-500/20 rounded"></span>
              </span>{" "}
              <br />
              We're Working with
            </motion.h2>

            {/* Paragraph Text */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-600 text-base sm:text-lg leading-relaxed font-sans"
            >
              We are passionate about helping you pursue your higher education
              goals at the best universities. Every year, many students rely on
              our support to make their dreams a reality.
            </motion.p>

            {/* Call to Action Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="pt-2"
            >
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center px-8 py-3.5 border border-transparent text-base font-bold rounded-xl text-white bg-orange-500 hover:bg-black shadow-lg shadow-orange-500/20 hover:shadow-black/20 transition-all duration-300"
              >
                Our Partners
                <svg
                  className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
