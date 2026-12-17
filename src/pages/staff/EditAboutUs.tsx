import { useState, useEffect } from 'react'
import { data, Link, useNavigate } from 'react-router-dom'
import { aboutUsService, departmentService } from '../../services'
import { useFetch, usePost, useUpdate } from '../../components/hooks/useApi'
import type { AboutUs, Department } from '../../interface/types'
import type { SetStateAction, Dispatch } from 'react'
import useHandleSubmit from '../../components/hooks/useHandleSubmit'

type listField = 'coreValues' | 'reinvestmentAreas' | 'revenueSources';

const DepartmentList = ({ departments, setDepartments }: {
  departments: Department[],
  setDepartments: Dispatch<SetStateAction<Department[]>>,
}) => {
  return (
    <div className='flex-col items-start flex gap-4'>
      <label className="block text-sm font-medium text-soil-700 mb-2">
        Departments
      </label>
      {departments?.map((dept: Department, deptIndex: number) => (
        <div key={deptIndex} className='w-full bg-soil-50 rounded-lg p-4 border border-soil-200'>
          <div className='flex justify-between items-center mb-3'>
            <h4 className='font-semibold text-soil-900'>Department {deptIndex + 1}</h4>
            <button
              onClick={() => {
                setDepartments((prev) => prev.filter((_, i) => i !== deptIndex))
              }}
              className='text-sm bg-red-500 text-soil-50 px-3 py-1 rounded hover:bg-red-600'
            >
              Remove Department
            </button>
          </div>
          <div className='space-y-3'>
            <div>
              <label className="block text-sm font-medium text-soil-700 mb-1">
                Name
              </label>
              <input
                value={dept.name}
                onChange={(e) => {
                  setDepartments((prev) => {
                    const newDepartments = [...prev]

                    console.log('the new department', newDepartments)
                    newDepartments[deptIndex] = { ...newDepartments[deptIndex], name: e.target.value }
                    return newDepartments
                  })
                }}
                className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none"
                placeholder="Department name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-soil-700 mb-1">
                Description
              </label>
              <textarea
                value={dept.description}
                onChange={(e) => {
                  setDepartments((prev) => {
                    const newDepartments = [...prev]
                    newDepartments[deptIndex] = { ...newDepartments[deptIndex], description: e.target.value }
                    return newDepartments
                  })
                }}
                rows={2}
                className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none resize-none"
                placeholder="Department description"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-soil-700 mb-1">
                Key Activities
              </label>
              {dept.keyActivities?.map((activity: string, actIndex: number) => (
                <div key={actIndex} className='flex gap-1 mb-2'>
                  <input
                    value={activity}
                    onChange={(e) => {
                      setDepartments((prev) => {
                        const newDepartments = [...prev]
                        newDepartments[deptIndex] = {
                          ...newDepartments[deptIndex],
                          keyActivities: [...(newDepartments[deptIndex].keyActivities || [])]
                        }
                        newDepartments[deptIndex].keyActivities[actIndex] = e.target.value
                        return newDepartments
                      })
                    }}
                    className="flex-1 px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none"
                    placeholder="Key activity"
                  />
                  <button
                    onClick={() => {
                      setDepartments((prev) => {
                        const newDepartments = [...prev]
                        newDepartments[deptIndex] = {
                          ...newDepartments[deptIndex],
                          keyActivities: newDepartments[deptIndex].keyActivities?.filter((_, i) => i !== actIndex) || []
                        }
                        return newDepartments
                      })
                    }}
                    className='text-xl bg-red-500 text-bold text-soil-50 text-center px-2.5 rounded-full'
                  >
                    -
                  </button>
                </div>
              ))}
              <button
                type='button'
                className='text-2xl bg-soil-900 text-bold text-soil-50 text-center px-2 rounded-full'
                onClick={() => {
                  setDepartments((prev) => {
                    const newDepartments = [...prev]
                    newDepartments[deptIndex] = {
                      ...newDepartments[deptIndex],
                      keyActivities: [...(newDepartments[deptIndex].keyActivities || []), '']
                    }
                    return newDepartments
                  })
                }}
              >
                +
              </button>
              <span className='ml-2 text-sm'>Add Key Activity</span>
            </div>
          </div>
        </div>
      ))}
      <button
        type='button'
        className='w-full py-3 rounded-lg font-semibold bg-leaf-600 text-white hover:bg-leaf-700 transition-colors'
        onClick={() => {
          setDepartments((prev) => [
            ...prev,
            {
              name: '',
              slug: '',
              description: '',
              keyActivities: [''],
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString()
            }
          ])
        }}
      >
        + Add Department
      </button>
    </div>
  )
}

const List = ({ label, formData, field, setFormData }: { formData: AboutUs, field: listField, label: string, setFormData: Dispatch<SetStateAction<AboutUs>> }) => {

  return (
    <div className='flex-col items-start flex gap-3'>
      <label className="block text-sm font-medium text-soil-700 mb-2">
        {label}
      </label>
      {formData[field]?.map((item: string, index: number) => (
        <div className='flex w-full gap-1'>
          <input
            value={item}
            onChange={(e) => {
              setFormData((prev) => {
                const newFormData = { ...prev }

                newFormData[field][index] = e.target.value

                return newFormData

              })

            }}
            className="flex-2 px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none resize-none"
            placeholder={`Ensert ${label}`}
          />

          <div className='flex items-center gap-1'>
            <button
              onClick={() => {
                setFormData((prev) => {
                  const indexToRemove = index

                  return (
                    {
                      ...prev,
                      [field]: prev[field].filter((_: string, i) => i !== indexToRemove)
                    }
                  )
                })
              }}
              className='text-xl bg-red-500 text-bold text-soil-50 text-center px-2.5 rounded-full'
            >
              -
            </button>
            <span className='text-red-500'>
              Remove
            </span>
          </div>
        </div>


      ))}
      <div className='flex items-center gap-2'>

        <button
          type='button'
          className='text-2xl bg-soil-900 text-bold text-soil-50 text-center px-2 rounded-full'
          onClick={() => setFormData({
            ...formData,
            [field]: [
              ...formData[field],
              ''
            ]

          })}
        >
          +
        </button>
        <span>Add {label}</span>


      </div>
    </div>
  )
}

const EditAboutUs = () => {
  const { data: aboutUsData, loading, refetch: fetchAboutUsData } = useFetch<AboutUs[]>(aboutUsService.getAll)
  const { data: departmentsData, refetch: fetchDepartmentsData } = useFetch<Department[]>(departmentService.getAll)
  const aboutUs = aboutUsData?.[0]

  const [formData, setFormData] = useState<AboutUs>({
    history: '',
    mission: '',
    slug: '',
    vision: '',
    coreValues: [] as string[],
    revenueSources: [] as string[],
    reinvestmentAreas: [] as string[]
  })

  const [departments, setDepartments] = useState<Department[]>([])

  useEffect(() => {
    fetchAboutUsData(null)
    fetchDepartmentsData(null)
  }, [fetchAboutUsData, fetchDepartmentsData])

  useEffect(() => {
    if (aboutUs) {
      setFormData({
        history: aboutUs.history || '',
        mission: aboutUs.mission || '',
        vision: aboutUs.vision || '',
        slug: aboutUs.slug || '',
        coreValues: aboutUs.coreValues || [],
        revenueSources: aboutUs.revenueSources || [],
        reinvestmentAreas: aboutUs.reinvestmentAreas || []
      })
    }
  }, [aboutUs])

  useEffect(() => {
    if (departmentsData) {
      setDepartments(departmentsData)
    }
  }, [departmentsData])

  const handleArrayChange = (field: 'coreValues' | 'revenueSources' | 'reinvestmentAreas', value: string) => {
    const items = value.split(',').map(item => item.trim()).filter(item => item)
    setFormData({ ...formData, [field]: items })
  }

  const { execute: updateDepartment, loading: departmentLoading } = useUpdate(departmentService.update)
  const {execute: createDepartment} = usePost(departmentService.create)

  const getDepartmentData = async() => {
    const dataToSend = new FormData()

    for (const dept of departments) {

      dataToSend.append('name', dept.name)
      dataToSend.append('slug', dept.name.toLowerCase().replace(/\s+/g, '-'))
      dataToSend.append('description', dept.description)
      dataToSend.append('keyActivities', JSON.stringify(dept.keyActivities?.filter(a => a.trim()) || []))
      
      if (dept.id) dataToSend.append('id', dept.id.toString())

      console.log('the department to be created:', dept)
      if (!dept.id){
        await createDepartment({...dept, slug: dataToSend.get('slug')?.toString()})
      }

    }
    return dataToSend
  }



  const { isSubmitting, handleSubmit } = useHandleSubmit(
    updateDepartment,
    '/staff/about-us/',
     getDepartmentData,
    true,

  )

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto mt-13">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-soil-200 rounded w-1/4" />
          <div className="h-64 bg-soil-200 rounded-xl" />
        </div>
      </div>
    )
  }

  if (!aboutUs) {
    return (
      <div className="max-w-4xl mx-auto mt-13">
        <p className="text-soil-600">No About Us data found. Please create one first.</p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto mt-13">
      <div className="mb-6">
        <Link
          to="/staff/about-us"
          className="inline-flex items-center text-leaf-600 hover:text-leaf-700 font-medium"
        >
          ← Back to About Us
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-md border border-soil-200 p-8">
        <h1 className="text-3xl font-bold text-soil-900! mb-6">Edit About Us & Departments</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-soil-700 mb-2">
              History *
            </label>
            <textarea
              required
              rows={4}
              value={formData.history}
              onChange={(e) => setFormData({ ...formData, history: e.target.value })}
              className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none resize-none"
              placeholder="Organization history"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-soil-700 mb-2">
              Mission *
            </label>
            <textarea
              required
              rows={3}
              value={formData.mission}
              onChange={(e) => setFormData({ ...formData, mission: e.target.value })}
              className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none resize-none"
              placeholder="Organization mission"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-soil-700 mb-2">
              Vision *
            </label>
            <textarea
              required
              rows={3}
              value={formData.vision}
              onChange={(e) => setFormData({ ...formData, vision: e.target.value })}
              className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none resize-none"
              placeholder="Organization vision"
            />
          </div>

          <List
            formData={formData}
            setFormData={setFormData}
            field='coreValues'
            label='Core Values'
          />

          <List
            formData={formData}
            setFormData={setFormData}
            field='revenueSources'
            label='Revenue Sources'
          />

          <List
            formData={formData}
            setFormData={setFormData}
            field='reinvestmentAreas'
            label='Reinvestment Areas'
          />

          <DepartmentList
            departments={departments}
            setDepartments={setDepartments}
          />

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 py-3 rounded-lg font-semibold bg-leaf-600 text-white hover:bg-leaf-700 transition-colors disabled:opacity-50"
            >
              {isSubmitting ? 'Saving...' : 'Save Changes'}
            </button>
            <Link
              to="/staff/about-us"
              className="flex-1 py-3 rounded-lg font-semibold bg-soil-200 text-soil-700 hover:bg-soil-300 transition-colors text-center"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditAboutUs
