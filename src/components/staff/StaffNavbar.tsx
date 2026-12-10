import { Link, useLocation, useNavigate } from 'react-router-dom'
import { authService } from '../../services/authService'

const StaffNavbar = () => {
  const location = useLocation()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await authService.logout()
    navigate('/staff/login')
  }

  const navItems = [
    { path: '/staff/dashboard', label: 'Dashboard' },
    { path: '/staff/produce', label: 'Produce' },
    { path: '/staff/projects', label: 'Projects' },
    { path: '/staff/about-us', label: 'About Us' },
    { path: '/staff/orders', label: 'Orders' },
    { path: '/staff/inquiries', label: 'Inquiries' },
  ]

  return (
    <nav className="fixed z-50 right-0 bg-leaf-600 left-0 md:left-56 px-4 text-white shadow-lg">
      <div className="container mx-auto">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center border-right-1 pr-2 border-soil-900">
            <Link to="/staff/dashboard" className="text-sm sm:text-xl font-bold">
              STAFF
            </Link>
          </div>

          <div className="flex items-center overflow-x-auto space-x-1"
          style={{ scrollbarWidth: 'none', scrollbarColor: '#4A7C59 #2C3E50' }}
          >
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 text-xs text-nowrap sm:text-sm rounded-lg transition-colors ${
                  location.pathname === item.path
                    ? 'bg-leaf-700 text-white'
                    : 'text-leaf-100 hover:bg-leaf-700'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center text-nowrap space-x-4">
            <Link
              to="/"
              className="px-4 py-2 text-xs md:text-sm bg-white text-leaf-600 rounded-lg font-semibold hover:bg-leaf-50 transition-colors"
            >
              View Site
            </Link>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-xs md:text-sm bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default StaffNavbar
