import { Outlet } from 'react-router-dom'
import StaffNavbar from '../../components/staff/StaffNavbar'

const StaffLayout = () => {
  return (
    <div className="min-h-screen bg-soil-50">
      <StaffNavbar />
      <main className="container mx-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}

export default StaffLayout
