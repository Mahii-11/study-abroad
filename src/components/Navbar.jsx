import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const menuItems = [
    {
      label: 'Services',
      submenu: ['Counselling', 'Application Support', 'Visa Assistance', 'Test Preparation']
    },
    {
      label: 'Study Destinations',
      submenu: ['USA', 'UK', 'Canada', 'Australia', 'Germany', 'Singapore']
    },
    {
      label: 'Tools',
      submenu: ['Cost Calculator', 'Eligibility Test', 'CGPA Calculator']
    }
  ]

  return (
    <motion.nav
      initial={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled || isOpen
    ? 'bg-white shadow-sm'
    : 'bg-transparent'
}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center"
             >
             <img
               src="images/logo.png"
               alt="EduVisa Logo"
               className="h-10 w-auto object-contain"
               />
                </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 items-center">
            {menuItems.map((item) => (
              <div key={item.label} className="relative group">
                <motion.button
                  whileHover={{ y: -2 }}
                  className="text-foreground hover:text-primary transition-colors text-sm font-medium flex items-center gap-1"
                >
                  {item.label}
                  <span className="text-xs">▼</span>
                </motion.button>
                
                {/* Dropdown Menu */}
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  className="absolute left-0 mt-2 w-48 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 py-2"
                >
                  {item.submenu.map((subitem) => (
                    <motion.a
                      key={subitem}
                      href={`#${subitem.toLowerCase()}`}
                      className="block px-4 py-2 text-sm text-foreground hover:bg-secondary hover:text-primary transition-colors"
                      whileHover={{ x: 4 }}
                    >
                      {subitem}
                    </motion.a>
                  ))}
                </motion.div>
              </div>
            ))}
            
            <motion.a
              href="#universities"
              whileHover={{ y: -2 }}
              className="text-foreground hover:text-primary transition-colors text-sm font-medium"
            >
              Universities
            </motion.a>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-orange-500 text-primary-foreground px-6 py-2 rounded-lg font-medium hover:shadow-lg transition-shadow"
            >
              Free Counselling
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            whileTap={{ scale: 0.95 }}
          >
            <span
              className={`w-6 h-0.5 bg-black transition-all ${
                isOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <span
              className={`w-6 h-0.5 bg-black transition-all ${
                isOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`w-6 h-0.5 bg-black transition-all ${
                isOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </motion.button>
        </div>

              {/* Mobile Menu Overlay */}
<motion.div
  initial={false}
  animate={{
    opacity: isOpen ? 1 : 0,
    pointerEvents: isOpen ? "auto" : "none",
  }}
  className="fixed inset-0 bg-black/40 z-40 md:hidden"
  onClick={() => setIsOpen(false)}
>
  
  {/* Sidebar Menu */}
  <motion.div
    initial={{ x: "-100%" }}
    animate={{
      x: isOpen ? 0 : "-100%",
    }}
    transition={{
      type: "tween",
      duration: 0.35,
      ease: "easeInOut",
    }}
    className="w-[85%] max-w-[320px] h-screen bg-white shadow-2xl p-5 overflow-y-auto"
    onClick={(e) => e.stopPropagation()}
  >

    {/* Logo */}
    <div className="flex items-center justify-between mb-8">
      <img
        src="images/logo.png"
        alt="Logo"
        className="h-10 w-auto"
      />

      <button
        onClick={() => setIsOpen(false)}
        className="text-2xl"
      >
        ✕
      </button>
    </div>

    {/* Menu Items */}
    <div className="space-y-3">

      {menuItems.map((item) => (
        <div key={item.label}>
          
          <button
            onClick={() =>
              setOpenDropdown(
                openDropdown === item.label
                  ? null
                  : item.label
              )
            }
            className="w-full flex justify-between items-center py-3 font-medium text-gray-800"
          >
            {item.label}

            <span
              className={`transition-transform duration-300 ${
                openDropdown === item.label
                  ? "rotate-180"
                  : ""
              }`}
            >
              ▼
            </span>
          </button>

          <motion.div
            initial={false}
            animate={{
              height:
                openDropdown === item.label
                  ? "auto"
                  : 0,
              opacity:
                openDropdown === item.label
                  ? 1
                  : 0,
            }}
            className="overflow-hidden pl-4"
          >
            {item.submenu.map((subitem) => (
              <a
                key={subitem}
                href={`#${subitem.toLowerCase()}`}
                className="block py-2 text-sm text-gray-600 hover:text-orange-500"
              >
                {subitem}
              </a>
            ))}
          </motion.div>
        </div>
      ))}

      <a
        href="#universities"
        className="block py-3 font-medium text-gray-800"
      >
        Universities
      </a>

      <button className="w-full mt-4 bg-orange-500 text-white py-3 rounded-xl font-medium">
        Free Counselling
      </button>
    </div>
  </motion.div>
</motion.div>
      </div>
    </motion.nav>
  )
}
