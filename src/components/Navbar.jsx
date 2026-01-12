import { Link, useLocation, useNavigate } from 'react-router-dom'
import { logout } from '../lib/api'

export default function Navbar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const linkClass = (path) => `px-3 py-2 rounded hover:bg-blue-100 ${pathname===path?'bg-blue-50 font-semibold':'text-gray-700'}`

  const onLogout = async () => {
    try {
      await logout()
    } catch (e) {
      // ignore errors, just navigate to login
    }
    navigate('/login')
  }

  return (
    <nav className="bg-white border-b shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="text-xl font-bold text-blue-600">SmartPark EPMS</div>
        <div className="flex gap-2">
          <Link className={linkClass('/employee')} to="/employee">Employee</Link>
          <Link className={linkClass('/department')} to="/department">Department</Link>
          <Link className={linkClass('/salary')} to="/salary">Salary</Link>
          <Link className={linkClass('/reports')} to="/reports">Reports</Link>
          <button onClick={onLogout} className={linkClass('/login')}>Logout</button>
        </div>
      </div>
    </nav>
  )
}