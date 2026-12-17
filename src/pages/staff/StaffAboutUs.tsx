import { Link } from 'react-router-dom'
import StaffTitle from '../../components/staff/staffTitle'
import { useFetch } from '../../components/hooks/useApi'
import { aboutUsService, departmentService } from '../../services'

import { useEffect } from 'react'
import type { AboutUs } from '../../interface/types'
import DepartmentCard from '../../components/common/DepartmentCard'
import type { Department } from '../../interface/types'

const List = ({ list, title }) => {
  return (
    (list?.length > 0) && (
      <div className="bg-soil-50 rounded-lg p-4 border border-soil-200">
        <h3 className="font-semibold text-soil-900! mb-2">{title}</h3>
        {list?.map((value, index) => {
          return (
            <p className="text-sm text-soil-700">
              <span className='text-lg text-bold text-soil-700 font-serif mr-2'>{index + 1}.</span>{value}</p>
          )
        })}
      </div>
    ))
}


const StaffAboutUs = () => {

  const { data: aboutUsData, refetch: fetchAboutUsData } = useFetch<AboutUs[]>(() => aboutUsService.getAll())
  const { data: departments, refetch: fetchDepartmentsData } = useFetch<Department[]>(() => departmentService.getAll())
  useEffect(() => {
    fetchAboutUsData(null)
    fetchDepartmentsData(null)
  }, [fetchAboutUsData, fetchDepartmentsData])

  const aboutUs = aboutUsData?.[0]

  return (
    <div className="space-y-6 mt-13">

      <StaffTitle
        title="About Us Management"
        linkUrl="/staff/about-us/edit"
        linkName="Edit About Us"
      />

      <div className="bg-white flex flex-col gap-3 rounded-xl shadow-md border border-soil-200 p-4">
        <p className="text-soil-600 mb-4">Manage the About Us content including history, mission, vision, and organizational values.</p>

        <div className="bg-soil-50 rounded-lg p-4 border border-soil-200">
          <h3 className="font-semibold text-soil-900! mb-2">History</h3>
          <p className="text-sm text-soil-600">{aboutUs?.history}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div className="bg-soil-50 rounded-lg p-4 border border-soil-200">
            <h3 className="font-semibold text-soil-900! mb-2">Mission</h3>
            <p className="text-sm text-soil-600">{aboutUs?.mission}</p>
          </div>
          <div className="bg-soil-50 rounded-lg p-4 border border-soil-200">
            <h3 className="font-semibold text-soil-900! mb-2">Vision</h3>
            <p className="text-sm text-soil-600">{aboutUs?.vision}</p>
          </div>
          <List
            title="Core Values"
            list={aboutUs?.coreValues}
          />
          <List
            title="Revenue Sources"
            list={aboutUs?.revenueSources}
          />
          <List
            title="Reinvestment Areas"
            list={aboutUs?.reinvestmentAreas}
          />

        </div>

        {departments && departments?.length > 0 && (
          <div className='bg-soil-100 p-4 rounded-lg border-1 border-soil-200'>
            <h3 className="font-semibold text-soil-900! mb-2">Deparments</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 rounded-lg">

              {departments?.map((dept) => {
                return (
                  <DepartmentCard
                    title={dept.name}
                    text={dept.description}
                    keyActivities={dept?.keyActivities || []}
              
                  />
                )
              })}
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

export default StaffAboutUs
