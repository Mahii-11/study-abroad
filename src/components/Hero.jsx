import { motion } from "framer-motion";
import { FaUserGraduate } from "react-icons/fa";

export default function Hero() {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section className="relative pt-16 sm:pt-20 md:pt-32 pb-12 sm:pb-16 md:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-white">
      {/* Curved background shapes - organic blob design */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Large curved shape bottom left */}
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-32 sm:-bottom-40 -left-32 sm:-left-40 w-64 sm:w-80 md:w-96 h-64 sm:h-80 md:h-96 bg-orange-100/30 rounded-full blur-xl"
        />

        {/* Curved shape top right */}
        <motion.div
          animate={{ x: [0, -15, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-16 sm:-top-20 -right-20 sm:right-0 w-56 sm:w-72 md:w-80 h-56 sm:h-72 md:h-80 bg-purple-100/25 rounded-full blur-lg"
        />

        {/* Small floating shape */}
        <motion.div
          animate={{ y: [0, -30, 0] }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="hidden sm:block absolute top-20 md:top-32 left-10 md:left-20 w-32 md:w-40 h-32 md:h-40 bg-yellow-200/15 rounded-full blur-lg"
        />
      </div>

      {/* Curved bottom blob shape */}
      <svg
        className="absolute bottom-0 left-0 right-0 w-full h-auto"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        style={{ display: "block" }}
      >
        <defs>
          <linearGradient
            id="blobGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop
              offset="0%"
              style={{ stopColor: "#f5f1e8", stopOpacity: 0.6 }}
            />
            <stop
              offset="100%"
              style={{ stopColor: "#ede8df", stopOpacity: 0.8 }}
            />
          </linearGradient>
        </defs>
        <path
          d="M 0,80 Q 120,40 240,60 T 480,30 T 720,70 T 960,45 T 1200,75 T 1440,50 L 1440,200 L 0,200 Z"
          fill="url(#blobGradient)"
        />
      </svg>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12 items-center">
          {/* Left side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              className="inline-block"
            >
              <span className="inline-block px-4 py-2 bg-orange-100 text-orange-600 rounded-full text-sm font-semibold">
                Education
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.div
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              className="space-y-4"
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight text-balance">
                Explore Your Knowledge
                <br className="hidden sm:block" />
                <span className="text-gray-800">
                  Start Your Journey
                </span>
              </h1>
            </motion.div>

            {/* Subheading */}
            <motion.p
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              className="text-base sm:text-lg text-gray-600 leading-relaxed"
            >
              We're here to offer complete support. Let us help you with a
              comprehensive guide through your educational journey across the
              globe.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 sm:px-8 py-2.5 sm:py-3 bg-orange-500 text-white text-sm sm:text-base rounded-full font-semibold hover:bg-orange-600 transition-all shadow-lg w-full sm:w-auto"
              >
                Get Started
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 sm:px-8 py-2.5 sm:py-3 text-gray-700 text-sm sm:text-base font-semibold hover:text-orange-500 transition-all w-full sm:w-auto"
              >
                Read More →
              </motion.button>
            </motion.div>

            {/* User avatars and testimonial */}
            <motion.div
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-col sm:flex-row items-start sm:items-center gap-3 pt-4"
            >
             <div className="flex -space-x-3">
                <div className="p-[2px] rounded-full bg-gradient-to-r from-orange-400 to-pink-500">
                    <img
                    src="/images/user1.jpg"
                    alt=""
                   className="w-10 h-10 rounded-full object-cover border-2 border-white"
                    />
                </div>

                <div className="p-[2px] rounded-full bg-gradient-to-r from-blue-400 to-cyan-500">
                    <img
                     src="/images/user2.jpg"
                     alt=""
                     className="w-10 h-10 rounded-full object-cover border-2 border-white"
                     />
                 </div>

                 <div className="p-[2px] rounded-full bg-gradient-to-r from-green-400 to-emerald-500">
                       <img
                        src="/images/user3.jpg"
                         alt=""
                       className="w-10 h-10 rounded-full object-cover border-2 border-white"
                      />
                     </div>
                  </div>

              <p className="text-xs sm:text-sm text-gray-600">
                <span className="font-semibold text-gray-900">
                  5,000+
                </span>{" "}
                Students are learning with us
              </p>
            </motion.div>
          </motion.div>

          {/* Right side - Image with curved background */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative flex items-center justify-center h-64 sm:h-80 md:h-96 lg:h-auto"
          >
            {/* Yellow curved background circle */}
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-0 bg-gradient-to-br from-yellow-300 via-yellow-200 to-yellow-100 rounded-2xl sm:rounded-3xl md:rounded-3xl lg:rounded-full opacity-80"
            />

            {/* Floating decorative badge */}
            <motion.div
              animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 bg-white rounded-full p-2 sm:p-3 shadow-lg z-20"
            >
                <FaUserGraduate className="text-2xl sm:text-3xl text-black" />
            </motion.div>

            {/* Small notification badge */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-4 sm:bottom-8 md:bottom-12 -left-2 sm:-left-4 bg-white rounded-lg p-2 sm:p-3 shadow-lg z-20 text-xs font-semibold text-gray-800 whitespace-nowrap"
            >
              Join Our Community
            </motion.div>

            {/* Student image */}
            <div className="relative z-10 w-full h-full flex items-center justify-center px-2 sm:px-0">
              <img
                src="images/student-hero.jpg"
                alt="Student with books"
                className="object-cover rounded-2xl sm:rounded-3xl h-full max-h-64 sm:max-h-80 md:max-h-96 w-auto"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}