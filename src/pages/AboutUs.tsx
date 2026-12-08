import Header from "../components/common/Header"
import { aboutUsService, departmentService } from '../services'
import { useFetch } from '../components/hooks/useApi'
import { useEffect } from 'react'
import type { AboutUs, Department } from '../services/types'

const DepartmentCard = ({ icon, customeStyles, title, text, keyActivities }) => {
  return (
    <div className="bg-soil-100 mt-5 flex flex-col gap-3 border-1 border-soil-200 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
      <div className="flex items-center mb-4">
        <div className="w-12 h-12 bg-aqua-100 rounded-lg flex items-center justify-center mr-4">
          <span className="text-2xl">🐟</span>
        </div>
        <p className={`${customeStyles && customeStyles} text-xl font-bold text-aqua-700`}>{title}</p>
      </div>
      <p className="text-soil-700 mb-3">
        {text}
      </p>
      <div className="font-serif text-sm text-soil-600">
        Key Activity:
        {keyActivities.map((activity: string) => {
          return (
            <div className="flex font-extrabold flex-row gap-3 font-sans text-sm">
              <span>.</span>
              <span className="font-medium">{activity}</span>
            </div>
          )
        })}

      </div>
    </div>
  )
}

const Card = ({ text, title, listItems = [], isList = false }: { text?: string, title: string, isList?: boolean, listItems?: [] }) => {


  if (!isList) {
    return (
      <div className="bg-soil-100 flex-col flex gap-3 rounded-xl p-6 shadow-m border-1 border-soil-200">
        <p className="text-xl font-bold font-serif text-leaf-700 mb-3">{title}</p>
        <p className="text-soil-700">
          {text}
        </p>
      </div>
    )
  }

  return (
    <div className="bg-soil-100 flex-col flex gap-3 rounded-xl p-6 shadow-md border-1 border-soil-200">
      <p className="text-xl font-bold font-serif text-harvest-700 mb-3">{title}</p>
      {listItems.map((item: string, index: number) => {
        return (
          <p className='text-md text-italic text-soil-700 flex-row flex gap-3'>
            <span className="text-2xl
           text-leaf-600 font-bold">{index + 1}</span>{item}</p>)
      })}

    </div>
  )

}


const AboutUs = () => {
  const { data: aboutUsData, loading: aboutUsLoading, error, refetch: fetchAboutUsData } = useFetch<AboutUs[]>(aboutUsService.getAll)
  const { data: departments, loading: departmentsLoading, refetch: fetchDepartmentsData } = useFetch<Department[]>(departmentService.getAll)

  useEffect(() => {
    fetchAboutUsData(null)
    fetchDepartmentsData(null)
  }, [fetchAboutUsData, fetchDepartmentsData])

  const aboutUs: AboutUs | undefined = aboutUsData?.[0]

  console.log('About Us Data:', aboutUs)
  console.log('Departments Data:', departments)

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <Header title="About Us" desc="Learn more about our organization and mission" />

      {/* Established in Kakuma History */}
      <div className="bg-soil-100 flex flex-col gap-3 rounded-xl p-6 md:p-8 shadow-md border border-soil-200 mb-8">
        <p className="text-2xl font-serif font-bold border-b-1 border-soil-200 text-leaf-700 mb-4">Our History in Kakuma</p>
        <div className="space-y-4 text-soil-700">
          <p>{aboutUs?.history || 'Loading history...'}</p>
        </div>
      </div>

      {/* Vision, Mission, and Core Values */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

        <Card
          title='Our Vision'
          text={aboutUs?.vision || 'Loading vision...'}
        />

        <Card
          title='Our Mission'
          text={aboutUs?.mission || 'Loading mission...'}
        />

        <Card
          title="Core Values"
          listItems={aboutUs?.coreValues || []}
          isList={true}
        />
      </div>


      {/* Self-sustaining CBO Revenue Reinvestment Model */}
      <div className="bg-gradient-to-r from-leaf-600 to-leaf-500 rounded-xl p-6 md:p-8 shadow-lg mb-8 text-white">
        <h2 className="text-2xl font-bold font-serif mb-4">Self-Sustaining CBO Revenue Reinvestment Model</h2>
        <div className="space-y-4">
          <p className="opacity-95">
            HFADO operates on a unique self-sustaining model where all revenue generated from our agricultural and aquaculture projects is reinvested back into the community. This approach ensures our long-term viability and maximizes our impact.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">


            <Card title="Revenue Sources"
              listItems={aboutUs?.revenueSources || []}
              isList={true}
            />


            <Card title="Reinvestment Area"
              listItems={aboutUs?.reinvestmentAreas || []}
              isList={true}
            />
          </div>
        </div>
      </div>

      {/* Core Departments */}
      <div className="bg-soil-100 flex flex-col gap-3 rounded-xl p-6 md:p-8 shadow-md border border-soil-200 mb-8">
        <p className="text-2xl font-serif font-bold border-b-1 border-soil-200 text-leaf-700 mb-4">Our Core Departments</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {departmentsLoading ? (
            Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="bg-soil-200 animate-pulse rounded-xl h-40" />
            ))
          ) : (
            departments?.map((dept) => (
              <DepartmentCard
                key={dept.id}
                title={dept.name}
                text={dept.description}
                keyActivities={dept.keyActivities}
                customeStyles="text-aqua-700"
              />
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default AboutUs
