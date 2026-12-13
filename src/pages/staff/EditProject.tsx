import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useParams } from 'react-router-dom'
import { projectService } from '../../services'
import type { Project, ProjectStatus } from '../../interface/types'
import useHandleSubmit from '../../components/hooks/useHandleSubmit'
import changeImage from '../../utils/handleImageChange'
import { useFetch, usePost, useUpdate } from '../../components/hooks/useApi'


const AddProject = () => {
    const [imagePreview, setImagePreview] = useState<string | null>(null)

    const [formData, setFormData] = useState({
        title: '',
        slug: '',
        status: 'awaiting_funding' as ProjectStatus,
        department: '',
        summary: '',
        cover_image: null as File | null,
        objective: '',
        funding_needed_kes: 0,
        funding_progress_notes: '',
        percentage_funded: 0
    })

    const { id } = useParams();

    const prepareFormData = () => {
        const dataToSend = new FormData()
        dataToSend.append('title', formData.title)
        dataToSend.append('slug', formData.slug)
        dataToSend.append('status', formData.status)
        dataToSend.append('department', formData.department)
        dataToSend.append('summary', formData.summary)
        dataToSend.append('objective', formData.objective)
        dataToSend.append('funding_needed_kes', formData.funding_needed_kes.toString())
        dataToSend.append('funding_progress_notes', formData.funding_progress_notes)
        dataToSend.append('percentage_funded', formData.percentage_funded.toString())
        dataToSend.append('id', id || '')
        if (formData.cover_image && formData.cover_image instanceof File) {
            dataToSend.append('cover_image', formData.cover_image)
        }
        return dataToSend
    }

    const { refetch: fetchProjectDetails, loading: projectDetailLoading, error, data: projectData } = useFetch<Project>(projectService.getById)

    const { execute: updateProjectData } = useUpdate(projectService.update)

    const { isSubmitting, handleSubmit } = useHandleSubmit(
        updateProjectData,
        '/staff/projects',
        prepareFormData,
        true
    )

    const handleImageChange = changeImage(setFormData, setImagePreview)

    useEffect(() => {
        if (id) {
            fetchProjectDetails(id)
        }
    }, [id, fetchProjectDetails])

    useEffect(() => {
        const setData = async () => {
            if (projectData) {
                setFormData({
                    title: projectData.title || '',
                    status: projectData.status || '',
                    department: projectData.department ? projectData.department : '',
                    summary: projectData.summary || '',
                    slug: projectData.slug || '',
                    // Fallback map syntax checking both array variants patterns safely
                    cover_image: projectData.cover_image || null,
                    objective: projectData.objective || '',
                    funding_needed_kes: projectData.funding_needed_kes || 0,
                    funding_progress_notes: projectData.funding_progress_notes || '',
                    percentage_funded: projectData.percentage_funded || 0
                });

                setImagePreview(projectData?.cover_image || null)
            }
        }

        setData()

    }, [projectData]);

    return (
        <div className="max-w-2xl mx-auto mt-13">
            <div className="mb-6">
                <Link
                    to="/staff/projects"
                    className="inline-flex items-center text-leaf-600 hover:text-leaf-700 font-medium"
                >
                    ← Back to Projects
                </Link>
            </div>

            <div className="bg-white rounded-xl shadow-md border border-soil-200 p-8">
                <h1 className="text-3xl font-bold text-soil-900! mb-6">Edit this project</h1>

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
                            Cover Image
                        </label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none"
                        />
                        {imagePreview && (
                            <div className="mt-3">
                                <img
                                    src={imagePreview}
                                    alt="Preview"
                                    className="w-48 h-48 object-cover rounded-lg border border-soil-300"
                                />
                            </div>
                        )}
                    </div>

                    <div className="flex gap-4">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex-1 py-3 rounded-lg font-semibold bg-leaf-600 text-white hover:bg-leaf-700 transition-colors disabled:opacity-50"
                        >
                            {isSubmitting ? 'Saving...' : 'Save Project'}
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
