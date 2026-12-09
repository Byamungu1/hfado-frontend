import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { projectService } from '../../services'
import type { Project, ProjectStatus } from '../../services/types'

const AddProject = () => {
  const navigate = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    status: 'awaiting_funding' as ProjectStatus,
    department: '',
    summary: '',
    objective: '',
    funding_needed_kes: 0,
    funding_progress_notes: '',
    cover_image_url: '',
    percentage_funded: 0
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      await projectService.create(formData)
      alert('Project added successfully!')
      navigate('/staff/projects')
    } catch (error) {
      console.error('Error adding project:', error)
      alert('There was an error adding the project. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <Link
          to="/staff/projects"
          className="inline-flex items-center text-leaf-600 hover:text-leaf-700 font-medium"
        >
          ← Back to Projects
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-md border border-soil-200 p-8">
        <h1 className="text-3xl font-bold text-soil-900! mb-6">Add New Project</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-soil-700 mb-2">
              Project Title *
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none"
              placeholder="Enter project title"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-soil-700 mb-2">
                Slug *
              </label>
              <input
                type="text"
                required
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
                className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none"
                placeholder="project-slug"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-soil-700 mb-2">
                Status *
              </label>
              <select
                required
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as ProjectStatus })}
                className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none"
              >
                <option value="awaiting_funding">Awaiting Funding</option>
                <option value="running">Running</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-soil-700 mb-2">
              Department *
            </label>
            <input
              type="text"
              required
              value={formData.department}
              onChange={(e) => setFormData({ ...formData, department: e.target.value })}
              className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none"
              placeholder="Enter department name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-soil-700 mb-2">
              Summary *
            </label>
            <textarea
              required
              rows={3}
              value={formData.summary}
              onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
              className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none resize-none"
              placeholder="Brief project summary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-soil-700 mb-2">
              Objective *
            </label>
            <textarea
              required
              rows={3}
              value={formData.objective}
              onChange={(e) => setFormData({ ...formData, objective: e.target.value })}
              className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none resize-none"
              placeholder="Project objective"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-soil-700 mb-2">
                Funding Needed (KES)
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={formData.funding_needed_kes}
                onChange={(e) => setFormData({ ...formData, funding_needed_kes: parseFloat(e.target.value) || 0 })}
                className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none"
                placeholder="Enter amount"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-soil-700 mb-2">
                Percentage Funded (%)
              </label>
              <input
                type="number"
                min="0"
                max="100"
                step="0.01"
                value={formData.percentage_funded}
                onChange={(e) => setFormData({ ...formData, percentage_funded: parseFloat(e.target.value) || 0 })}
                className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none"
                placeholder="Enter percentage"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-soil-700 mb-2">
              Funding Progress Notes
            </label>
            <textarea
              rows={2}
              value={formData.funding_progress_notes}
              onChange={(e) => setFormData({ ...formData, funding_progress_notes: e.target.value })}
              className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none resize-none"
              placeholder="Progress notes"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-soil-700 mb-2">
              Cover Image URL
            </label>
            <input
              type="url"
              value={formData.cover_image_url}
              onChange={(e) => setFormData({ ...formData, cover_image_url: e.target.value })}
              className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none"
              placeholder="Enter image URL"
            />
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 py-3 rounded-lg font-semibold bg-leaf-600 text-white hover:bg-leaf-700 transition-colors disabled:opacity-50"
            >
              {isSubmitting ? 'Adding...' : 'Add Project'}
            </button>
            <Link
              to="/staff/projects"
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

export default AddProject
