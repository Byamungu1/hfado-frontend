import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { produceItemService, produceOrderService } from '../services'
import { useFetch } from '../components/hooks/useApi'
import { useEffect } from 'react'
import type { ProduceItem } from '../services/types'

const OrderModal = ({ isOpen, onClose, product }: {isOpen: boolean; onClose: () => void; product: ProduceItem}) => {
  const [formData, setFormData] = useState({
    buyerName: '',
    buyerEmail: '',
    phone: '',
    quantity: 1,
    pickupDelivery: 'pickup'
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (!isOpen) return null

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      await produceOrderService.create({
        produce_item_id: product.id,
        buyer_name: formData.buyerName,
        buyer_email: formData.buyerEmail,
        buyer_phone: formData.phone,
        quantity: formData.quantity,
        delivery_notes: formData.pickupDelivery === 'delivery' ? 'Delivery requested' : 'Pickup at HFADO Center',
        status: 'new'
      })
      alert('Order submitted successfully! We will contact you shortly.')
      onClose()
    } catch (error) {
      console.error('Error submitting order:', error)
      alert('There was an error submitting your order. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  console.log('Order Modal - Product:', product)

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <p className="text-2xl font-bold text-soil-900">Place Order</p>
            <button
              onClick={onClose}
              className="text-soil-500 hover:text-soil-700 text-2xl"
            >
              ×
            </button>
          </div>

          <div className="bg-leaf-50 flex gap-3 rounded-lg p-4 mb-6">
            <img src={product.image_url} alt={product.name} className="w-30 h-20 object-cover rounded-lg mb-3" />
            <div>
            <p className="font-semibold text-leaf-700 mb-1">{product.name}</p>
            <p className="text-leaf-600 font-bold">KES {product.price.toLocaleString()} / {product.unit}</p>
          </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-soil-700 mb-1">
                Your Name *
              </label>
              <input
                type="text"
                required
                value={formData.buyerName}
                onChange={(e) => setFormData({ ...formData, buyerName: e.target.value })}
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
                value={formData.buyerEmail}
                onChange={(e) => setFormData({ ...formData, buyerEmail: e.target.value })}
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
                Quantity *
              </label>
              <input
                type="number"
                required
                min="1"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none"
              />
              <p className="text-sm text-soil-500 mt-1">
                Total: KES {(product.price * formData.quantity).toLocaleString()}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-soil-700 mb-2">
                Preference *
              </label>
              <div className="space-y-2">
                <label className="flex items-center p-3 border border-soil-200 rounded-lg cursor-pointer hover:bg-soil-50 transition-colors">
                  <input
                    type="radio"
                    name="pickupDelivery"
                    value="pickup"
                    checked={formData.pickupDelivery === 'pickup'}
                    onChange={(e) => setFormData({ ...formData, pickupDelivery: e.target.value })}
                    className="mr-3 text-leaf-600 focus:ring-leaf-500"
                  />
                  <span className="text-soil-700">Pickup at HFADO Center</span>
                </label>
                <label className="flex items-center p-3 border border-soil-200 rounded-lg cursor-pointer hover:bg-soil-50 transition-colors">
                  <input
                    type="radio"
                    name="pickupDelivery"
                    value="delivery"
                    checked={formData.pickupDelivery === 'delivery'}
                    onChange={(e) => setFormData({ ...formData, pickupDelivery: e.target.value })}
                    className="mr-3 text-leaf-600 focus:ring-leaf-500"
                  />
                  <span className="text-soil-700">Delivery (Additional charges may apply)</span>
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={!product.stock_status || isSubmitting}
              className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                product.stock_status === 'in_stock'
                  ? 'bg-leaf-600 text-white hover:bg-leaf-700'
                  : 'bg-soil-300 text-soil-500 cursor-not-allowed'
              } disabled:opacity-50`}
            >
              {isSubmitting ? 'Submitting...' : product.stock_status === 'in_stock' ? 'Submit Order' : 'Out of Stock'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false)
  const { data: product, loading, error, refetch: fetchProductData } = useFetch<ProduceItem>(() => produceItemService.getById(parseInt(id || '0')))

  useEffect(() => {
    if (id) {
      console.log('Fetching product with ID:', id)
      fetchProductData(id)
    }
  }, [id, fetchProductData])

  const produceCategory = {
    vegetable: 'Vegetable',
    fish_fingerlings: 'Fish Fingerlings',
    chicken: 'Chicken',
    eggs: 'Eggs',
    goats: 'Goats'
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-soil-200 rounded w-1/4" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="h-80 bg-soil-200 rounded-xl" />
            <div className="space-y-4">
              <div className="h-8 bg-soil-200 rounded w-3/4" />
              <div className="h-6 bg-soil-200 rounded w-1/2" />
              <div className="h-32 bg-soil-200 rounded" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-soil-600">Product not found.</p>
        <Link to="/produce" className="text-leaf-600 hover:text-leaf-700">Back to Produce</Link>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <Link
        to="/produce"
        className="inline-flex items-center text-leaf-600 hover:text-leaf-700 mb-6 font-medium"
      >
        ← Back to Produce
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Product Image */}
        <div className="bg-white rounded-xl shadow-md border border-soil-200 overflow-hidden">
          <div className="h-80 bg-soil-100 flex items-center justify-center">
            {product.image_url ? (
              <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
            ) : (
              <span className="text-soil-400 text-lg">Product Image</span>
            )}
          </div>
        </div>

        {/* Product Details */}
        <div className="space-y-6">
          <div>
            <span className="inline-block px-3 py-1 bg-leaf-100 text-leaf-700 rounded-full text-sm font-medium mb-3">
              {produceCategory[product.category] || product.category}
            </span>
            <p className="py-4 text-3xl md:text-4xl font-bold text-soil-900 mb-2">{product.name}</p>
            <p className="text-leaf-600 font-bold text-2xl">
              KES {product.price.toLocaleString()} <span className="text-lg font-normal text-soil-600">/ {product.unit}</span>
            </p>
          </div>

          <div className="flex items-center gap-4">
            <span
              className={`inline-block px-4 py-2 rounded-full text-sm font-medium ${
                product.stock_status === 'in_stock'
                  ? 'bg-green-100 text-green-800'
                  : product.stock_status === 'harvest_soon'
                  ? 'bg-yellow-100 text-yellow-800'
                  : 'bg-red-100 text-red-800'
              }`}
            >
              {product.stock_status === 'in_stock' ? 'In Stock' : product.stock_status === 'harvest_soon' ? 'Harvest Soon' : 'Out of Stock'}
            </span>
            <span className="text-soil-500 text-sm">
              Last updated: {new Date(product.updated_at).toLocaleDateString()}
            </span>
          </div>

          <div className="bg-soil-50 flex flex-col gap-3 rounded-xl p-6 border border-soil-200">
            <p className="text-xl font-bold text-soil-900">Description</p>
            <p className="text-soil-700 mb-2 leading-relaxed">{product.description}</p>
          </div>

          <button
            onClick={() => setIsOrderModalOpen(true)}
            disabled={product.stock_status !== 'in_stock'}
            className={`w-full py-4 rounded-xl font-semibold text-lg transition-colors ${
              product.stock_status === 'in_stock'
                ? 'bg-leaf-600 text-white hover:bg-leaf-700 shadow-md hover:shadow-lg'
                : 'bg-soil-300 text-soil-500 cursor-not-allowed'
            }`}
          >
            {product.stock_status === 'in_stock' ? 'Place Order' : 'Out of Stock'}
          </button>

          <div className="bg-aqua-50 rounded-xl p-6 border border-aqua-200">
            <p className="font-bold text-aqua-700 mb-2">Pickup Information</p>
            <p className="text-soil-700 text-sm">
              Orders can be picked up at HFADO Center in Kakuma. Delivery options available for select areas.
              Contact us via WhatsApp for delivery arrangements.
            </p>
          </div>
        </div>
      </div>

      {/* Order Modal */}
      <OrderModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        product={product}
      />
    </div>
  )
}

export default ProductDetail
