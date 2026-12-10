import { Outlet } from 'react-router-dom'
import StaffNavbar from '../../components/staff/StaffNavbar'
import { AuthProvider, useGlobalContext } from '../../context/globalContext'
import { useRouter } from '../../router';


const StaffLayout = () => {
  const {user, loginRole} = useGlobalContext()

  const router = useRouter()

  if (!user || loginRole !== 'admin') {
    router.push('staff/login')
    return
  }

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
