import { useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/common/Header'
import { projectService } from '../services'
import { useFetch } from '../components/hooks/useApi'
import { useEffect } from 'react'
import type { Project } from '../services/types'
import { ProjectSkeleton } from '../components/common/Skeleton'

const statusTabs = [
  'Running Projects',
  'Projects Awaiting Funding'
]

const Projects = () => {
  const [selectedStatus, setSelectedStatus] = useState('Running Projects')
  const { data: projects, loading, error, refetch: fetchProjectData } = useFetch<Project[]>(projectService.getAll)

  useEffect(() => {
    fetchProjectData(null)
  }, [fetchProjectData])

  const filteredProjects = (projects || []).filter(project => {
    if (selectedStatus === 'Running Projects') {
      return project.status === 'running'
    } else {
      return project.status === 'awaiting_funding'
    }
  })

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <Header title="Our Projects" 
      desc="Support our initiatives to empower communities through sustainable agriculture"/>

      {/* Status Tabs */}
      <div className="flex gap-2 items-center overflow-hidden mb-8">
        {statusTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setSelectedStatus(tab)}
            className={`
              px-3 py-3 overflow-hidden rounded-lg font-medium transition-all duration-200 whitespace-nowrap
              ${selectedStatus === tab
                ? 'bg-leaf-600 text-white shadow-md'
                : 'bg-white text-soil-800 hover:bg-leaf-50 border border-soil-200'
              }
            `}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Project Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          Array.from({ length: 6 }).map((_, index) => (
            <ProjectSkeleton key={index} />
          ))
        ) : (
          filteredProjects.map((project) => (
            <Link
              key={project.id}
              to={`/projects/${project.id}`}
              className="bg-white rounded-xl shadow-md border border-soil-200 hover:shadow-lg transition-all duration-200 overflow-hidden group"
            >
              {/* Cover Image */}
              <div className="h-48 bg-soil-100 flex items-center justify-center relative overflow-hidden">
                {project.cover_image_url ? (
                  <img src={project.cover_image_url} alt={project.title} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-soil-400 text-sm">Project Image</span>
                )}
                <div className="absolute inset-0 bg-leaf-600/0 group-hover:bg-leaf-600/10 transition-colors duration-200" />
                {/* Status Badge */}
                <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-medium ${
                  project.status === 'running'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-orange-100 text-orange-800'
                }`}>
                  {project.status === 'running' ? 'Running' : 'Awaiting Funding'}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="inline-block px-2 py-1 bg-leaf-100 text-leaf-700 rounded text-xs font-medium">
                    {project.department}
                  </span>
                </div>
                <p className="font-semibold text-soil-900 text-lg mb-2 line-clamp-2">{project.title}</p>
                <p className="text-soil-600 text-sm mb-3 line-clamp-2">{project.summary}</p>

                {/* Location */}
                <div className="flex items-center text-soil-500 text-sm mb-3">
                  <span className="mr-1">📍</span>
                  <span>{project.department}</span>
                </div>

                {/* Funding Progress */}
                <div className="mb-3">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-soil-600">Funding Needed</span>
                    <span className="font-bold text-leaf-600">
                      KES {project.funding_needed_kes?.toLocaleString() || 'N/A'}
                    </span>
                  </div>
                  <div className="text-soil-500 text-xs mb-2">
                    {project.funding_progress_notes}
                  </div>
                </div>

                {/* CTA */}
                <div className="flex gap-2">
                  {project.status === 'running' ? (
                    <button className="flex-1 bg-aqua-600 text-white py-2 rounded-lg font-medium hover:bg-aqua-700 transition-colors text-sm">
                      Partner
                    </button>
                  ) : (
                    <button className="flex-1 bg-leaf-600 text-white py-2 rounded-lg font-medium hover:bg-leaf-700 transition-colors text-sm">
                      Fund This Project
                    </button>
                  )}
                </div>
              </div>
            </Link>
          ))
        )}
      </div>

      {!loading && filteredProjects.length === 0 && (
        <div className="text-center py-12">
          <p className="text-soil-600 text-lg">No projects found in this category.</p>
        </div>
      )}
    </div>
  )
}

export default Projects
