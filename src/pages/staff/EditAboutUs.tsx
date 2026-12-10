import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { aboutUsService } from '../../services'
import { useFetch } from '../../components/hooks/useApi'
import type { AboutUs } from '../../interface/types'

const EditAboutUs = () => {
  const navigate = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { data: aboutUsData, loading, refetch: fetchAboutUsData } = useFetch<AboutUs[]>(aboutUsService.getAll)
  const aboutUs = aboutUsData?.[0]

  const [formData, setFormData] = useState({
    history: '',
    mission: '',
    vision: '',
    coreValues: [] as string[],
    revenueSources: [] as string[],
    reinvestmentAreas: [] as string[]
  })

  useEffect(() => {
    fetchAboutUsData(null)
  }, [fetchAboutUsData])

  useEffect(() => {
    if (aboutUs) {
      setFormData({
        history: aboutUs.history || '',
        mission: aboutUs.mission || '',
        vision: aboutUs.vision || '',
        coreValues: aboutUs.coreValues || [],
        revenueSources: aboutUs.revenueSources || [],
        reinvestmentAreas: aboutUs.reinvestmentAreas || []
      })
    }
  }, [aboutUs])

  const handleArrayChange = (field: 'coreValues' | 'revenueSources' | 'reinvestmentAreas', value: string) => {
    const items = value.split(',').map(item => item.trim()).filter(item => item)
    setFormData({ ...formData, [field]: items })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      if (aboutUs) {
        await aboutUsService.update(aboutUs.id, formData)
        alert('About Us updated successfully!')
        navigate('/staff/about-us')
      }
    } catch (error) {
      console.error('Error updating About Us:', error)
      alert('There was an error updating. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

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
        <h1 className="text-3xl font-bold text-soil-900! mb-6">Edit About Us</h1>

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

          <div>
            <label className="block text-sm font-medium text-soil-700 mb-2">
              Core Values (comma-separated)
            </label>
            <textarea
              rows={3}
              value={formData.coreValues.join(', ')}
              onChange={(e) => handleArrayChange('coreValues', e.target.value)}
              className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none resize-none"
              placeholder="Value 1, Value 2, Value 3"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-soil-700 mb-2">
              Revenue Sources (comma-separated)
            </label>
            <textarea
              rows={3}
              value={formData.revenueSources.join(', ')}
              onChange={(e) => handleArrayChange('revenueSources', e.target.value)}
              className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none resize-none"
              placeholder="Source 1, Source 2, Source 3"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-soil-700 mb-2">
              Reinvestment Areas (comma-separated)
            </label>
            <textarea
              rows={3}
              value={formData.reinvestmentAreas.join(', ')}
              onChange={(e) => handleArrayChange('reinvestmentAreas', e.target.value)}
              className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none resize-none"
              placeholder="Area 1, Area 2, Area 3"
            />
          </div>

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
