import { motion } from 'framer-motion';
// প্রয়োজনীয় সব মডার্ন আইকনস ইমপোর্ট করা হয়েছে 
import { 
  FaFacebookF, 
  FaLinkedinIn, 
  FaTwitter, 
  FaInstagram 
} from 'react-icons/fa';
import { 
  LuPhone, 
  LuMail, 
  LuMapPin 
} from 'react-icons/lu';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    'Company': ['About Us', 'Our Team', 'Careers', 'Blog'],
    'Services': ['University Selection', 'Visa Guidance', 'Counselling', 'Scholarships'],
    'Resources': ['FAQ', 'Guides', 'Webinars', 'Contact'],
    'Legal': ['Privacy Policy', 'Terms & Conditions', 'Cookie Policy', 'Disclaimer'],
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  // সোশ্যাল মিডিয়ার জন্য আইকন অ্যারে অবজেক্ট
  const socials = [
    { icon: <FaFacebookF size={16} />, url: "#" },
    { icon: <FaLinkedinIn size={16} />, url: "#" },
    { icon: <FaTwitter size={16} />, url: "#" },
    { icon: <FaInstagram size={16} />, url: "#" }
  ];

  // কন্টাক্ট তথ্যের জন্য আইকন অ্যারে অবজেক্ট (ইমোজির পরিবর্তে রিয়্যাক্ট আইকন)
  const contactInfo = [
    { icon: <LuPhone size={18} className="text-indigo-400" />, title: 'Call Us', info: '+1 (800) 123-4567' },
    { icon: <LuMail size={18} className="text-indigo-400" />, title: 'Email Us', info: 'support@eduvisa.com' },
    { icon: <LuMapPin size={18} className="text-indigo-400" />, title: 'Visit Us', info: 'New York, USA' },
  ];

  return (
    <footer className="bg-slate-900 text-white font-sans select-none">
      {/* Newsletter section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="border-b border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-2">Stay Updated</h3>
              <p className="text-slate-400 text-sm md:text-base">
                Subscribe to our newsletter for latest updates on scholarships and admissions.
              </p>
            </div>
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors text-sm"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-semibold transition-colors text-sm cursor-pointer"
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 mb-12"
        >
          {/* Brand section */}
          <motion.div variants={itemVariants} className="sm:col-span-2 md:col-span-1">
            <h2 className="text-2xl font-black bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent mb-4 tracking-tight">
              EduVisa
            </h2>
            <p className="text-slate-400 text-sm mb-5 leading-relaxed">
              Making education accessible to deserving students worldwide.
            </p>
            {/* সোশ্যাল মিডিয়া লিংক আইকন */}
            <div className="flex gap-3">
              {socials.map((social, idx) => (
                <motion.a
                  key={idx}
                  href={social.url}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-9 h-9 rounded-full bg-slate-800 hover:bg-indigo-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors shadow-sm"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <motion.div key={category} variants={itemVariants}>
              <h4 className="font-bold text-sm tracking-wide uppercase text-white mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 4 }}
                      className="text-slate-400 hover:text-indigo-400 transition-colors text-sm font-medium inline-block"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Divider */}
        <div className="border-t border-slate-800/80 pt-8">
          {/* Contact info bar (ইমোজি রিপ্লেস করে আইকন বসানো হয়েছে) */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-8"
          >
            {contactInfo.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -2 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-slate-800/40 border border-slate-800 hover:border-indigo-500/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{item.title}</p>
                  <p className="font-semibold text-sm text-slate-200 mt-0.5">{item.info}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Bottom bar */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-slate-800 text-xs md:text-sm text-slate-400"
          >
            <p className="text-center md:text-left leading-relaxed">
              &copy; {currentYear} EduVisa. All rights reserved. | Helping students achieve their dreams worldwide.
            </p>
            <div className="flex gap-6 font-medium">
              <motion.a href="#" whileHover={{ color: '#818cf8' }} className="hover:text-indigo-400 transition-colors">
                Privacy
              </motion.a>
              <motion.a href="#" whileHover={{ color: '#818cf8' }} className="hover:text-indigo-400 transition-colors">
                Terms
              </motion.a>
              <motion.a href="#" whileHover={{ color: '#818cf8' }} className="hover:text-indigo-400 transition-colors">
                Sitemap
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}