import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authService } from '../services/authService'
import { usePost } from '../components/hooks/useApi'
import { useGlobalContext } from '../context/globalContext'


const StaffLogin = () => {
 
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const { execute: executeLogin, loading: loginLoading } = usePost(authService.login)

  const { user, saveLoginRole, loginRole, refetchLoginRole,
    saveSession, refreshUserProfile } = useGlobalContext()

    const navigate = useNavigate()




  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')

    if (loginLoading) return

    try {
      const response = await executeLogin(formData)

      console.log('the login data', response)

      if (response.data.access && response.data.refresh) {
        saveSession(response.data.access, response.data.refresh)
        saveLoginRole('staff')
        refreshUserProfile()
        navigate('/staff/dashboard')
      }

    } catch (err: any) {
      console.error('Login error:', err)
      setError(err.response?.data?.detail || 'We are sorry, PLease try again')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-soil-50 flex items-center justify-center p-4">
      <div className="bg-white shadow-2xl max-w-md w-full p-8">
        {/* Logo/Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-leaf-100 rounded-full mb-4">
            <span className="text-4xl">🌱</span>
          </div>
          <h1 className="text-3xl font-bold text-soil-900! mb-2">HFADO Staff Portal</h1>
          <p className="text-soil-600">Sign in to manage produce, projects, and orders</p>
        </div>

        {/* Demo Credentials */}
        <div className="bg-leaf-50 border border-leaf-200 rounded-lg p-4 mb-6">
          <p className="text-sm font-semibold text-leaf-700 mb-2">Demo Credentials:</p>
          <div className="text-xs text-soil-600 space-y-1">
            <p><strong>Admin:</strong> admin / admin123</p>
            <p><strong>Staff:</strong> staff / staff123</p>
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-soil-700 mb-2">
              Username *
            </label>
            <input
              type="text"
              required
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              className="w-full px-4 py-3 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none transition-all"
              placeholder="Enter your username"
              disabled={isSubmitting}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-soil-700 mb-2">
              Password *
            </label>
            <input
              type="password"
              required
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full px-4 py-3 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none transition-all"
              placeholder="Enter your password"
              disabled={isSubmitting}
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 rounded-lg font-semibold bg-leaf-600 text-white hover:bg-leaf-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
          >
            {isSubmitting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        {/* Footer */}
        <div className="mt-8 text-center">
          <Link
            to="/"
            className="text-leaf-600 hover:text-leaf-700 font-medium text-sm transition-colors"
          >
            ← Back to Home
          </Link>
        </div>

        {/* Security Notice */}
        <div className="mt-6 pt-6 border-t border-soil-200">
          <p className="text-xs text-soil-500 text-center">
            🔒 Secure login • Authorized staff only
          </p>
        </div>
      </div>
    </div>
  )
}

export default StaffLogin
