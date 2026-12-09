import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { produceItemService } from '../../services'
import type { ProduceItem, ProduceCategory, ProduceUnit, StockStatus } from '../../services/types'

const AddProduce = () => {
  const navigate = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    category: 'vegetable' as ProduceCategory,
    unit: 'kg' as ProduceUnit,
    price: 0,
    stock_status: 'in_stock' as StockStatus,
    description: '',
    image_url: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      await produceItemService.create(formData)
      alert('Produce item added successfully!')
      navigate('/staff/produce')
    } catch (error) {
      console.error('Error adding produce:', error)
      alert('There was an error adding the produce item. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <Link
          to="/staff/produce"
          className="inline-flex items-center text-leaf-600 hover:text-leaf-700 font-medium"
        >
          ← Back to Produce
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-md border border-soil-200 p-8">
        <h1 className="text-3xl font-bold text-soil-900! mb-6">Add New Produce Item</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-soil-700 mb-2">
              Product Name *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none"
              placeholder="Enter product name"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-soil-700 mb-2">
                Category *
              </label>
              <select
                required
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as ProduceCategory })}
                className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none"
              >
                <option value="vegetable">Vegetable</option>
                <option value="fish_fingerlings">Fish Fingerlings</option>
                <option value="chicken">Chicken</option>
                <option value="eggs">Eggs</option>
                <option value="goats">Goats</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-soil-700 mb-2">
                Unit *
              </label>
              <select
                required
                value={formData.unit}
                onChange={(e) => setFormData({ ...formData, unit: e.target.value as ProduceUnit })}
                className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none"
              >
                <option value="kg">kg</option>
                <option value="g">g</option>
                <option value="tray">tray</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-soil-700 mb-2">
                Price (KES) *
              </label>
              <input
                type="number"
                required
                min="0"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none"
                placeholder="Enter price"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-soil-700 mb-2">
                Stock Status *
              </label>
              <select
                required
                value={formData.stock_status}
                onChange={(e) => setFormData({ ...formData, stock_status: e.target.value as StockStatus })}
                className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none"
              >
                <option value="in_stock">In Stock</option>
                <option value="harvest_soon">Harvest Soon</option>
                <option value="out_of_stock">Out of Stock</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-soil-700 mb-2">
              Image URL
            </label>
            <input
              type="url"
              value={formData.image_url}
              onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
              className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none"
              placeholder="Enter image URL"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-soil-700 mb-2">
              Description *
            </label>
            <textarea
              required
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none resize-none"
              placeholder="Enter product description"
            />
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 py-3 rounded-lg font-semibold bg-leaf-600 text-white hover:bg-leaf-700 transition-colors disabled:opacity-50"
            >
              {isSubmitting ? 'Adding...' : 'Add Produce Item'}
            </button>
            <Link
              to="/staff/produce"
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

export default AddProduce
