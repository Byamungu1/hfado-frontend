import { Link } from 'react-router-dom'

const StaffAboutUs = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-soil-900">About Us Management</h1>
        <Link
          to="/staff/about-us/edit"
          className="px-6 py-3 bg-leaf-600 text-white rounded-lg font-semibold hover:bg-leaf-700 transition-colors"
        >
          Edit About Us
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-md border border-soil-200 p-8">
        <p className="text-soil-600 mb-4">Manage the About Us content including history, mission, vision, and organizational values.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-soil-50 rounded-lg p-4 border border-soil-200">
            <h3 className="font-semibold text-soil-900 mb-2">History</h3>
            <p className="text-sm text-soil-600">Organization background and founding story</p>
          </div>
          <div className="bg-soil-50 rounded-lg p-4 border border-soil-200">
            <h3 className="font-semibold text-soil-900 mb-2">Mission & Vision</h3>
            <p className="text-sm text-soil-600">Core purpose and future goals</p>
          </div>
          <div className="bg-soil-50 rounded-lg p-4 border border-soil-200">
            <h3 className="font-semibold text-soil-900 mb-2">Values & Revenue</h3>
            <p className="text-sm text-soil-600">Core values and revenue sources</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StaffAboutUs
