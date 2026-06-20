import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../contexts/AuthContext'
import { UserPlus, AlertCircle } from 'lucide-react'

export default function Register() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    password2: '',
    first_name: '',
    last_name: '',
    role: 'researcher',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (formData.password !== formData.password2) {
      setError('Passwords do not match')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('http://localhost:8000/api/auth/register/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        navigate('/login')
      } else {
        const data = await response.json()
        setError(data.detail || 'Registration failed')
      }
    } catch (err) {
      setError('An error occurred during registration')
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
        className="max-w-md w-full max-h-[90vh] bg-white dark:bg-gray-950 p-6 rounded-3xl border border-gray-100 dark:border-gray-850 shadow-xl flex flex-col overflow-hidden"
      >
        <div className="flex-shrink-0">
          <div className="flex justify-center">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-xl font-heading">M</span>
            </div>
          </div>
          <h2 className="mt-3 text-center text-xl font-heading font-extrabold text-gray-900 dark:text-white">
            Create your account
          </h2>
          <p className="mt-1 text-center text-xs text-gray-500 dark:text-gray-400">
            Or{' '}
            <Link to="/login" className="font-semibold text-secondary hover:text-secondary-650">
              sign in to existing account
            </Link>
          </p>
        </div>

        <form className="mt-4 flex-grow flex flex-col overflow-hidden justify-between" onSubmit={handleSubmit}>
          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-3 flex items-center space-x-3 flex-shrink-0 mb-3"
            >
              <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 flex-shrink-0" />
              <span className="text-xs text-red-600 dark:text-red-400">{error}</span>
            </motion.div>
          )}

          <div className="flex-grow overflow-y-auto pr-1 space-y-3 pb-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="first_name" className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                  First Name
                </label>
                <input
                  id="first_name"
                  name="first_name"
                  type="text"
                  required
                  value={formData.first_name}
                  onChange={handleChange}
                  className="appearance-none relative block w-full px-3 py-2 border border-gray-205 dark:border-gray-800 placeholder-gray-400 dark:placeholder-gray-500 text-gray-900 dark:text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs bg-slate-50 dark:bg-slate-950"
                  placeholder="First name"
                />
              </div>

              <div>
                <label htmlFor="last_name" className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                  Last Name
                </label>
                <input
                  id="last_name"
                  name="last_name"
                  type="text"
                  required
                  value={formData.last_name}
                  onChange={handleChange}
                  className="appearance-none relative block w-full px-3 py-2 border border-gray-205 dark:border-gray-800 placeholder-gray-400 dark:placeholder-gray-500 text-gray-900 dark:text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs bg-slate-50 dark:bg-slate-950"
                  placeholder="Last name"
                />
              </div>
            </div>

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
                className="appearance-none relative block w-full px-3 py-2 border border-gray-205 dark:border-gray-800 placeholder-gray-400 dark:placeholder-gray-500 text-gray-900 dark:text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs bg-slate-50 dark:bg-slate-950"
                placeholder="Choose a username"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="appearance-none relative block w-full px-3 py-2 border border-gray-205 dark:border-gray-800 placeholder-gray-400 dark:placeholder-gray-500 text-gray-900 dark:text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs bg-slate-50 dark:bg-slate-950"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label htmlFor="role" className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                Role
              </label>
              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="appearance-none relative block w-full px-3 py-2 border border-gray-205 dark:border-gray-800 text-gray-900 dark:text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs bg-slate-50 dark:bg-slate-950 cursor-pointer"
              >
                <option value="researcher">Researcher</option>
                <option value="editor">Editor</option>
                <option value="research_director">Research Director</option>
                <option value="super_admin">Super Admin</option>
              </select>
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
                className="appearance-none relative block w-full px-3 py-2 border border-gray-205 dark:border-gray-800 placeholder-gray-400 dark:placeholder-gray-500 text-gray-900 dark:text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs bg-slate-50 dark:bg-slate-950"
                placeholder="Create a password"
              />
            </div>

            <div>
              <label htmlFor="password2" className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                Confirm Password
              </label>
              <input
                id="password2"
                name="password2"
                type="password"
                required
                value={formData.password2}
                onChange={handleChange}
                className="appearance-none relative block w-full px-3 py-2 border border-gray-205 dark:border-gray-800 placeholder-gray-400 dark:placeholder-gray-500 text-gray-900 dark:text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary text-xs bg-slate-50 dark:bg-slate-950"
                placeholder="Confirm your password"
              />
            </div>
          </div>

          <div className="flex-shrink-0 pt-2 border-t border-gray-100 dark:border-gray-850">
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-2.5 px-4 border border-transparent text-xs font-bold rounded-xl text-white bg-primary hover:bg-primary-600 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? (
                'Creating account...'
              ) : (
                <>
                  <UserPlus className="w-4 h-4 mr-2" />
                  Create account
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}
