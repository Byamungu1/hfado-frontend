import { Link } from 'react-router-dom'
import StaffTitle from '../../components/staff/staffTitle'
import { useCountContext } from '../../context/useCountContext'
import { useEffect } from 'react'

const StaffDashboard = () => {

  const {counts, fetchAllCounts, isLoading} = useCountContext()

  useEffect(()=>{
    fetchAllCounts()
  }, [fetchAllCounts])

  console.log('counts produce', counts.produceCounts)

  const stats = [
    { label: 'Total Produce Items', value: counts.produceCounts, link: '/staff/produce', color: 'bg-leaf-500' },
    { label: 'Active Projects', value: counts.activeProjectCounts, link: '/staff/projects', color: 'bg-aqua-500' },
    { label: 'Waiting Funding Projects', value: counts.waitingFundingProjects, link: '/staff/projects', color: 'bg-harvest-500' },
    { label: 'Pending Orders', value: counts.ordersCounts, link: '/staff/orders', color: 'bg-orange-500' },
    { label: 'New Inquiries', value: counts.newInquirirsCounts, link: '/staff/inquiries', color: 'bg-purple-500' },
  ]

  const quickActions = [
    { label: 'Add Produce Item', link: '/staff/produce/add', icon: '🌱' },
    { label: 'Add Project', link: '/staff/projects/add', icon: '📋' },
    { label: 'Edit About Us', link: '/staff/about-us/edit', icon: '📝' },
    { label: 'View Orders', link: '/staff/orders', icon: '📦' },
  ]

  return (
    <div className="space-y-8 mt-13">
     
      <StaffTitle 
      title="Staff Dashboard"
      description="Manage produce, projects, orders, and inquiries from this dashboard."
      />

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            to={stat.link}
            className={`${stat.color} text-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow`}
          >
            <p className="text-3xl font-bold mb-2">{isLoading ? '...': stat.value}</p>
            <p className="text-sm opacity-90">{stat.label}</p>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-3xl font-bold text-soil-900! mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <Link
              key={action.label}
              to={action.link}
              className="bg-white rounded-xl p-6 shadow-md border border-soil-200 hover:shadow-lg transition-shadow flex flex-col items-center justify-center space-y-2"
            >
              <span className="text-4xl">{action.icon}</span>
              <span className="font-semibold text-soil-900">{action.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default StaffDashboard
