import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { projectService, contactInquiryService } from '../services'
import { useFetch } from '../components/hooks/useApi'
import { useEffect } from 'react'
import type { Project } from '../services/types'

const FundModal = ({ isOpen, onClose, project }: { isOpen: boolean; onClose: () => void; project: Project }) => {
  const [formData, setFormData] = useState({
    donorName: '',
    email: '',
    phone: '',
    amount: 10000,
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (!isOpen) return null

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      await contactInquiryService.create({
        sender_name: formData.donorName,
        sender_contact: formData.phone,
        organization: null,
        inquiry_type: 'Partnership',
        project_id: project.id,
        message: `Funding inquiry: ${formData.amount} KES. ${formData.message}`
      })
      alert('Thank you for your interest in funding this project! We will contact you shortly.')
      onClose()
    } catch (error) {
      console.error('Error submitting funding:', error)
      alert('There was an error. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <p className="text-2xl font-bold text-soil-900">Fund This Project</p>
            <button
              onClick={onClose}
              className="text-soil-500 hover:text-soil-700 text-2xl"
            >
              ×
            </button>
          </div>

          <div className="bg-leaf-50 rounded-lg p-4 mb-6">
            <p className="font-semibold text-leaf-700 mb-1">{project.title}</p>
            <p className="text-soil-600 text-sm">
              Funding Goal: KES {project.funding_needed_kes && project.funding_needed_kes.toLocaleString()}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-soil-700 mb-1">
                Your Name *
              </label>
              <input
                type="text"
                required
                value={formData.donorName}
                onChange={(e) => setFormData({ ...formData, donorName: e.target.value })}
                className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-soil-700 mb-1">
                Email *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-soil-700 mb-1">
                Phone / WhatsApp *
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none"
                placeholder="Enter your phone number"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-soil-700 mb-1">
                Contribution Amount (KES) *
              </label>
              <input
                type="number"
                required
                min="1000"
                step="1000"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none"
              />
              <div className="flex gap-2 mt-2">
                {[10000, 25000, 50000, 100000].map((amount) => (
                  <button
                    key={amount}
                    type="button"
                    onClick={() => setFormData({ ...formData, amount })}
                    className="px-3 py-1 bg-soil-100 text-soil-700 rounded text-sm hover:bg-soil-200 transition-colors"
                  >
                    {amount.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-soil-700 mb-1">
                Message (Optional)
              </label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none resize-none"
                rows="3"
                placeholder="Any additional comments or requests"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-lg font-semibold bg-leaf-600 text-white hover:bg-leaf-700 transition-colors disabled:opacity-50"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Contribution'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

const PartnerModal = ({ isOpen, onClose, project }: { isOpen: boolean; onClose: () => void; project: Project  }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    partnershipType: 'fund',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (!isOpen) return null

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      await contactInquiryService.create({
        sender_name: formData.name,
        sender_contact: formData.phone,
        organization: formData.company || null,
        inquiry_type: 'Partnership',
        project_id: project.id,
        message: `Partnership type: ${formData.partnershipType}. ${formData.message}`
      })
      alert('Thank you for your interest in partnering with us! We will contact you shortly.')
      onClose()
    } catch (error) {
      console.error('Error submitting partnership:', error)
      alert('There was an error. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <p className="text-2xl font-bold text-soil-900">Partner With Us</p>
            <button
              onClick={onClose}
              className="text-soil-500 hover:text-soil-700 text-2xl"
            >
              ×
            </button>
          </div>

          <div className="bg-aqua-50 rounded-lg p-4 mb-6">
            <p className="font-semibold text-aqua-700 mb-1">{project.title}</p>
            <p className="text-soil-600 text-sm">
              Choose how you'd like to partner with this project
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-soil-700 mb-1">
                Your Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-aqua-500 focus:border-transparent outline-none"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-soil-700 mb-1">
                Email *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-aqua-500 focus:border-transparent outline-none"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-soil-700 mb-1">
                Phone Number *
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-aqua-500 focus:border-transparent outline-none"
                placeholder="Enter your phone number"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-soil-700 mb-1">
                Company / Organization (Optional)
              </label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-aqua-500 focus:border-transparent outline-none"
                placeholder="Enter your company or organization name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-soil-700 mb-2">
                Partnership Type *
              </label>
              <div className="space-y-2">
                <label className="flex items-center p-3 border border-soil-200 rounded-lg cursor-pointer hover:bg-soil-50 transition-colors">
                  <input
                    type="radio"
                    name="partnershipType"
                    value="materials"
                    checked={formData.partnershipType === 'materials'}
                    onChange={(e) => setFormData({ ...formData, partnershipType: e.target.value })}
                    className="mr-3 text-aqua-600 focus:ring-aqua-500"
                  />
                  <span className="text-soil-700">Provide Materials for the Project</span>
                </label>
                <label className="flex items-center p-3 border border-soil-200 rounded-lg cursor-pointer hover:bg-soil-50 transition-colors">
                  <input
                    type="radio"
                    name="partnershipType"
                    value="fund"
                    checked={formData.partnershipType === 'fund'}
                    onChange={(e) => setFormData({ ...formData, partnershipType: e.target.value })}
                    className="mr-3 text-aqua-600 focus:ring-aqua-500"
                  />
                  <span className="text-soil-700">Directly Fund the Project</span>
                </label>
                <label className="flex items-center p-3 border border-soil-200 rounded-lg cursor-pointer hover:bg-soil-50 transition-colors">
                  <input
                    type="radio"
                    name="partnershipType"
                    value="comment"
                    checked={formData.partnershipType === 'comment'}
                    onChange={(e) => setFormData({ ...formData, partnershipType: e.target.value })}
                    className="mr-3 text-aqua-600 focus:ring-aqua-500"
                  />
                  <span className="text-soil-700">Leave a Comment or Statement</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-soil-700 mb-1">
                Message / Statement *
              </label>
              <textarea
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-aqua-500 focus:border-transparent outline-none resize-none"
                rows="4"
                placeholder="Please provide details about your partnership interest"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-lg font-semibold bg-aqua-600 text-white hover:bg-aqua-700 transition-colors disabled:opacity-50"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Partnership Inquiry'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

const ProjectDetail = () => {
  const { id } = useParams()
  const [isFundModalOpen, setIsFundModalOpen] = useState(false)
  const [isPartnerModalOpen, setIsPartnerModalOpen] = useState(false)
  const { data: project, loading, refetch: fetchProjectData } = useFetch<Project>(()=> projectService.getById(parseInt(id || '0')))


  useEffect(() => {

    if (id) {
      fetchProjectData(id)
    }
  }, [id, fetchProjectData])

  console.log('Project Detail - Project:', project)

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-soil-200 rounded w-1/4" />
          <div className="h-64 bg-soil-200 rounded-xl" />
          <div className="space-y-4">
            <div className="h-8 bg-soil-200 rounded w-3/4" />
            <div className="h-6 bg-soil-200 rounded w-1/2" />
            <div className="h-32 bg-soil-200 rounded" />
          </div>
        </div>
      </div>
    )
  }

  if (!project) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-soil-600">Project not found.</p>
        <Link to="/projects" className="text-leaf-600 hover:text-leaf-700">Back to Projects</Link>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <Link
        to="/projects"
        className="inline-flex items-center text-leaf-600 hover:text-leaf-700 mb-6 font-medium"
      >
        ← Back to Projects
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Cover Image */}
          <div className="bg-white rounded-xl shadow-md border border-soil-200 overflow-hidden">
            <div className="h-80 bg-soil-100 flex items-center justify-center">
              {project.cover_image_url ? (
                <img src={project.cover_image_url} alt={project.title} className="w-full h-full object-cover" />
              ) : (
                <span className="text-soil-400 text-lg">Project Cover Image</span>
              )}
            </div>
          </div>

          {/* Project Header */}
          <div className="bg-soil-100 rounded-xl shadow-md border border-soil-200 p-6">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                project.status === 'running'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-orange-100 text-orange-800'
              }`}>
                {project.status === 'running' ? 'Running' : 'Awaiting Funding'}
              </span>
              <span className="inline-block px-3 py-1 bg-leaf-100 text-leaf-700 rounded-full text-sm font-medium">
                {project.department}
              </span>
            </div>
            <p className="text-3xl md:text-5xl font-bold font-serif text-soil-900 mb-4"
            style={{ marginBottom: '1rem' }}
            >{project.title}</p>
            <p className="text-soil-700 text-lg font-sans leading-relaxed">{project.summary}</p>
          </div>

          {/* Objective */}
          <div className="bg-soil-100 flex flex-col gap-3 rounded-xl shadow-md border border-soil-200 p-6">
            <p className="text-2xl font-serif font-bold text-soil-900 mb-4">Objective</p>
            <p className="text-soil-700 leading-relaxed">{project.objective}</p>
          </div>

          {/* Funding Information */}
          <div className="bg-soil-100 flex flex-col gap-3 rounded-xl shadow-md border border-soil-200 p-6">
            <p className="text-2xl font-serif font-bold text-soil-900 mb-4">Funding Information</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-soil-600 text-sm mb-1">Funding Needed</p>
                <p className="text-2xl font-bold text-leaf-600">KES {project.funding_needed_kes?.toLocaleString() || 'N/A'}</p>
              </div>
            </div>
            <p className="text-soil-700 mt-3">{project.funding_progress_notes}</p>
          </div>
        </div>

        {/* Sidebar */}
        <nav className="lg:fixed mt-6 lg:mt-0 top-3 right-2 lg:w-[26.5%] space-y-6">
          {/* Funding Card */}
          <div className="bg-soil-100 rounded-xl shadow-md border border-soil-200 p-6 sticky top-4">
            <p className="text-xl font-bold font-serif text-soil-900 mb-4">Actions</p>

            <div className="space-y-3">
              {project.status === 'running' ? (
                <button
                  onClick={() => setIsPartnerModalOpen(true)}
                  className="w-full py-3 rounded-lg font-semibold bg-aqua-600 text-white hover:bg-aqua-700 transition-colors shadow-md"
                >
                  Partner With Us
                </button>
              ) : (
                <button
                  onClick={() => setIsFundModalOpen(true)}
                  className="w-full py-3 rounded-lg font-semibold bg-leaf-600 text-white hover:bg-leaf-700 transition-colors shadow-md"
                >
                  Fund This Project
                </button>
              )}
            </div>
          </div>
        </nav>
      </div>

      {/* Fund Modal */}
      <FundModal
        isOpen={isFundModalOpen}
        onClose={() => setIsFundModalOpen(false)}
        project={project}
      />

      {/* Partner Modal */}
      <PartnerModal
        isOpen={isPartnerModalOpen}
        onClose={() => setIsPartnerModalOpen(false)}
        project={project}
      />
    </div>
  )
}

export default ProjectDetail
