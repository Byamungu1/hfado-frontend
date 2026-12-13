import { Link } from 'react-router-dom'
import { projectService } from '../../services'
import { useFetch } from '../../components/hooks/useApi'
import { useEffect } from 'react'
import type { Project } from '../../interface/types'
import StaffTitle from '../../components/staff/staffTitle'

import { useNavigate } from 'react-router-dom'

const StaffProjects = () => {
  const { data: projects, loading, refetch: fetchProjectData } = useFetch<Project[]>(projectService.getAll)

  useEffect(() => {
    fetchProjectData(null)
  }, [fetchProjectData])

  const navigate = useNavigate()

  return (
    <div className="space-y-6 mt-13">
      
      <StaffTitle 
      title="Project Management"
      linkUrl="/staff/projects/add"
      linkName="Add New Project"
      />

      {loading ? (
        <div className="animate-pulse space-y-4">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="h-20 bg-soil-200 rounded-lg" />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-md border border-soil-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-soil-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-soil-900">Title</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-soil-900">Department</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-soil-900">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-soil-900">Funding</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-soil-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-soil-200">
              {projects?.map((project) => (
                <tr key={project.id} className="hover:bg-soil-50"
                onClick={() => {
                  navigate(`/staff/projects/edit/${project.id}/`);
                }}
                >
                  <td className="px-6 py-4 text-sm text-soil-900">{project.title}</td>
                  <td className="px-6 py-4 text-sm text-soil-600">{project.department}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      project.status === 'running' ? 'bg-green-100 text-green-800' :
                      project.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                      'bg-orange-100 text-orange-800'
                    }`}>
                      {project.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-soil-900">
                    {project.funding_needed_kes ? `KES ${project.funding_needed_kes.toLocaleString()}` : 'N/A'}
                  </td>
                  <td className="px-6 py-4 text-sm"
                  
                  onClick={() => {
                    navigate(`staff/projects/${project.id}/edit`);
                  }}
                  >
                    <button className="text-leaf-600 hover:text-leaf-700 font-medium">Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default StaffProjects
