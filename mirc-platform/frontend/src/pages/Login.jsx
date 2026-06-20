import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../contexts/AuthContext'
import { LogIn, AlertCircle } from 'lucide-react'

export default function Login() {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await login(formData.username, formData.password)
      navigate('/')
    } catch (err) {
      setError('Invalid username or password')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="h-screen w-screen overflow-hidden flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full space-y-6 bg-white dark:bg-gray-950 p-8 rounded-3xl border border-gray-100 dark:border-gray-850 shadow-xl"
      >
        <div>
          <div className="flex justify-center">
            <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-2xl font-heading">M</span>
            </div>
          </div>
          <h2 className="mt-4 text-center text-2xl font-heading font-extrabold text-gray-900 dark:text-white">
            Sign in to MIRC
          </h2>
          <p className="mt-1 text-center text-xs text-gray-500 dark:text-gray-400">
            Or{' '}
            <Link to="/register" className="font-semibold text-secondary hover:text-secondary-650">
              create a new account
            </Link>
          </p>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-3 flex items-center space-x-3"
            >
              <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 flex-shrink-0" />
              <span className="text-xs text-red-600 dark:text-red-400">{error}</span>
            </motion.div>
          )}

          <div className="space-y-3">
            <div>
              <label htmlFor="username" className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                Username
              </label>
              <input
                id="username"
                name="username"
                type="text"
                required
                value={formData.username}
                onChange={handleChange}
                className="appearance-none relative block w-full px-3 py-2.5 border border-gray-200 dark:border-gray-800 placeholder-gray-400 dark:placeholder-gray-500 text-gray-900 dark:text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs bg-slate-50 dark:bg-slate-950"
                placeholder="Enter your username"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={handleChange}
                className="appearance-none relative block w-full px-3 py-2.5 border border-gray-200 dark:border-gray-800 placeholder-gray-400 dark:placeholder-gray-500 text-gray-900 dark:text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs bg-slate-50 dark:bg-slate-950"
                placeholder="Enter your password"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="group relative w-full flex justify-center py-2.5 px-4 border border-transparent text-xs font-bold rounded-xl text-white bg-primary hover:bg-primary-600 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? (
              'Signing in...'
            ) : (
              <>
                <LogIn className="w-4 h-4 mr-2" />
                Sign in
              </>
            )}
          </button>
        </form>

        {/* Credentials Info & click-to-autofill */}
        <div className="p-3 bg-secondary/5 dark:bg-secondary/10 border border-secondary/25 dark:border-secondary/20 rounded-xl text-center space-y-1">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Demo Administration Login</p>
          <button
            type="button"
            onClick={() => setFormData({ username: 'admin', password: 'admin123' })}
            className="text-xs font-semibold text-secondary hover:text-secondary-600 block w-full hover:underline focus:outline-none"
          >
            Username: <span className="font-bold font-mono bg-white dark:bg-slate-900 px-1 py-0.5 rounded border border-slate-200/50 dark:border-slate-800">admin</span> | Password: <span className="font-bold font-mono bg-white dark:bg-slate-900 px-1 py-0.5 rounded border border-slate-200/50 dark:border-slate-800">admin123</span>
            <span className="block text-[9px] text-slate-450 mt-1 font-normal font-sans">(Click this card to auto-fill details)</span>
          </button>
        </div>
      </motion.div>
    </div>
  )
}
