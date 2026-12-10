import { Outlet } from 'react-router-dom'
import StaffNavbar from '../../components/staff/StaffNavbar'
import { useGlobalContext } from '../../context/globalContext'
import { useRouter } from '../../router';
import { useEffect } from 'react';


const StaffLayout = () => {
  const {user, loginRole} = useGlobalContext()

  const router = useRouter()

  console.log('the user', user)
  console.log('the login role', loginRole)


  useEffect(()=>{
      if (!user || loginRole !== 'staff') {
    router.push('staff/login')
    return
  }
  }, [user, loginRole, router])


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
