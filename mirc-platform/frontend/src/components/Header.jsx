import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Moon, Sun, Globe, Search, User } from 'lucide-react'
import { useState, useEffect } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import { useLanguage } from '../contexts/LanguageContext'
import { useAuth } from '../contexts/AuthContext'
import { motion, AnimatePresence } from 'framer-motion'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const { language, changeLanguage, t } = useLanguage()
  const { user, logout } = useAuth()
  const location = useLocation()

  const navItems = [
    { name: t('home'), path: '/' },
    { name: t('about'), path: '/about' },
    { name: t('publications'), path: '/publications' },
    { name: t('projects'), path: '/projects' },
    { name: t('team'), path: '/team' },
    { name: t('news'), path: '/news' },
    { name: t('contact'), path: '/contact' },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className="h-20 w-full bg-white/80 dark:bg-slate-950/80 border-b border-slate-100 dark:border-slate-800/80 backdrop-blur-md z-50 flex-shrink-0 flex items-center transition-all duration-300"
    >
      <div className="w-full px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2.5 group flex-shrink-0">
          <div className="relative">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-md shadow-primary/20 group-hover:shadow-lg group-hover:shadow-primary/40 transition-all duration-300 transform group-hover:scale-105">
              <span className="text-white font-extrabold text-xl font-heading">M</span>
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-xl blur-md opacity-25 group-hover:opacity-40 transition-opacity"></div>
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-extrabold text-base text-primary dark:text-white tracking-tight leading-none">
              MIRC
            </span>
            <span className="text-[9px] text-slate-400 dark:text-slate-500 font-extrabold tracking-wider uppercase mt-1">
              Mudug Insight
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 ${
                  isActive
                    ? 'text-primary dark:text-white bg-primary/5 dark:bg-primary/20'
                    : 'text-slate-650 dark:text-slate-355 hover:text-primary dark:hover:text-white hover:bg-slate-55 dark:hover:bg-slate-900/60'
                }`}
              >
                {item.name}
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-to-r from-primary to-secondary rounded-full"
                    initial={false}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center space-x-2 flex-shrink-0">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-all duration-300 text-slate-600 dark:text-slate-350 hover:text-slate-950 dark:hover:text-white"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>

          {/* Language Selector */}
          <div className="relative">
            <button className="p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-all duration-300 text-slate-600 dark:text-slate-350 hover:text-slate-950 dark:hover:text-white">
              <Globe size={16} />
            </button>
            <select
              value={language}
              onChange={(e) => changeLanguage(e.target.value)}
              className="absolute inset-0 opacity-0 cursor-pointer"
            >
              <option value="en">English</option>
              <option value="so">Somali</option>
              <option value="ar">Arabic</option>
            </select>
          </div>

          {/* User Actions */}
          {user ? (
            <div className="flex items-center space-x-2">
              {['super_admin', 'research_director', 'editor'].includes(user.role) && (
                <Link
                  to="/admin"
                  className="flex items-center space-x-1.5 px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 rounded-xl font-bold text-[11px] hover:border-secondary hover:text-secondary transition-all"
                >
                  <span>Dashboard</span>
                </Link>
              )}
              <button
                onClick={logout}
                className="flex items-center space-x-1 px-3 py-2 bg-red-500 hover:bg-red-600 text-white rounded-xl font-bold text-[11px] transition-colors"
              >
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="flex items-center space-x-1.5 px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary-600 transition-all duration-300 font-bold text-[11px] shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30"
            >
              <User size={14} />
              <span>Login</span>
            </Link>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-all duration-300 text-slate-650 dark:text-slate-350"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute top-20 left-0 right-0 z-50 lg:hidden overflow-hidden bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800/80 shadow-xl"
          >
            <div className="py-4 space-y-1.5 px-6">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 ${
                      isActive
                        ? 'text-primary dark:text-white bg-primary/5 dark:bg-primary/20'
                        : 'text-slate-650 dark:text-slate-350 hover:text-primary dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-900/60'
                    }`}
                  >
                    {item.name}
                  </Link>
                )
              })}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                {user ? (
                  <div className="flex gap-2">
                    {['super_admin', 'research_director', 'editor'].includes(user.role) && (
                      <Link
                        to="/admin"
                        onClick={() => setIsOpen(false)}
                        className="px-4 py-2 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white rounded-xl font-bold text-xs"
                      >
                        Dashboard
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        logout()
                        setIsOpen(false)
                      }}
                      className="px-4 py-2 bg-red-500 text-white rounded-xl font-bold text-xs"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center space-x-1.5 px-4 py-2 bg-primary text-white rounded-xl font-bold text-xs"
                  >
                    <User size={14} />
                    <span>Login</span>
                  </Link>
                )}
                <div className="relative">
                  <button className="p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900">
                    <Globe size={16} />
                  </button>
                  <select
                    value={language}
                    onChange={(e) => changeLanguage(e.target.value)}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  >
                    <option value="en">English</option>
                    <option value="so">Somali</option>
                    <option value="ar">Arabic</option>
                  </select>
                </div>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
