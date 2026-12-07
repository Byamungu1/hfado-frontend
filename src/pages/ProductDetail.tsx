import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'

const products = [
  {
    id: 1,
    name: 'Fresh Tomatoes',
    category: 'Vegetables',
    price: 150,
    unit: 'kg',
    stock: 'In Stock',
    inStock: true,
    lastUpdated: '2025-01-15',
    description: 'Locally grown, vine-ripened tomatoes perfect for salads and cooking. Organic farming practices used.',
    image: 'tomatoes'
  },
  {
    id: 2,
    name: 'Organic Lettuce',
    category: 'Vegetables',
    price: 80,
    unit: 'head',
    stock: 'In Stock',
    inStock: true,
    lastUpdated: '2025-01-15',
    description: 'Fresh, crisp organic lettuce grown without pesticides. Great for salads and sandwiches.',
    image: 'lettuce'
  },
  {
    id: 3,
    name: 'Sweet Potatoes',
    category: 'Vegetables',
    price: 120,
    unit: 'kg',
    stock: 'In Stock',
    inStock: true,
    lastUpdated: '2025-01-14',
    description: 'Sweet, nutritious sweet potatoes harvested from our community gardens.',
    image: 'sweet-potatoes'
  },
  {
    id: 4,
    name: 'Fresh Carrots',
    category: 'Vegetables',
    price: 100,
    unit: 'kg',
    stock: 'In Stock',
    inStock: true,
    lastUpdated: '2025-01-15',
    description: 'Crunchy, sweet carrots perfect for snacking or cooking. Grown using sustainable methods.',
    image: 'carrots'
  },
  {
    id: 5,
    name: 'Tilapia Fingerlings',
    category: 'Fingerlings & Fish',
    price: 50,
    unit: 'piece',
    stock: 'In Stock',
    inStock: true,
    lastUpdated: '2025-01-15',
    description: 'Healthy tilapia fingerlings for your fish farming needs. Disease-free and well-fed.',
    image: 'fingerlings'
  },
  {
    id: 6,
    name: 'Fresh Tilapia',
    category: 'Fingerlings & Fish',
    price: 400,
    unit: 'kg',
    stock: 'In Stock',
    inStock: true,
    lastUpdated: '2025-01-15',
    description: 'Freshly harvested tilapia from our aquaculture ponds. High protein, sustainably raised.',
    image: 'tilapia'
  },
  {
    id: 7,
    name: 'Whole Chicken',
    category: 'Chicken',
    price: 650,
    unit: 'bird',
    stock: 'In Stock',
    inStock: true,
    lastUpdated: '2025-01-15',
    description: 'Free-range whole chicken, ethically raised. Fresh and flavorful.',
    image: 'chicken'
  },
  {
    id: 8,
    name: 'Chicken Thighs',
    category: 'Chicken',
    price: 350,
    unit: 'kg',
    stock: 'Low Stock',
    inStock: true,
    lastUpdated: '2025-01-14',
    description: 'Tender chicken thighs, perfect for grilling or roasting.',
    image: 'chicken-thighs'
  },
  {
    id: 9,
    name: 'Farm Fresh Eggs',
    category: 'Eggs',
    price: 450,
    unit: 'tray (30)',
    stock: 'In Stock',
    inStock: true,
    lastUpdated: '2025-01-15',
    description: 'Fresh farm eggs from free-range chickens. Rich in nutrients and flavor.',
    image: 'eggs'
  },
  {
    id: 10,
    name: 'Boiled Eggs',
    category: 'Eggs',
    price: 20,
    unit: 'piece',
    stock: 'In Stock',
    inStock: true,
    lastUpdated: '2025-01-15',
    description: 'Perfectly boiled eggs, ready to eat. Great for quick meals.',
    image: 'boiled-eggs'
  },
  {
    id: 11,
    name: 'Local Goat',
    category: 'Goats',
    price: 8000,
    unit: 'animal',
    stock: 'In Stock',
    inStock: true,
    lastUpdated: '2025-01-13',
    description: 'Healthy local goats for breeding or meat. Well-fed and disease-free.',
    image: 'goat'
  },
  {
    id: 12,
    name: 'Goat Meat',
    category: 'Goats',
    price: 600,
    unit: 'kg',
    stock: 'Out of Stock',
    inStock: false,
    lastUpdated: '2025-01-12',
    description: 'Fresh goat meat, lean and flavorful. Locally sourced.',
    image: 'goat-meat'
  },
]

const OrderModal = ({ isOpen, onClose, product }) => {
  const [formData, setFormData] = useState({
    buyerName: '',
    phone: '',
    quantity: 1,
    pickupDelivery: 'pickup'
  })

  if (!isOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Order submitted:', { ...formData, productId: product.id })
    alert('Order submitted successfully! We will contact you shortly.')
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-soil-900">Place Order</h2>
            <button
              onClick={onClose}
              className="text-soil-500 hover:text-soil-700 text-2xl"
            >
              ×
            </button>
          </div>

          <div className="bg-leaf-50 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-leaf-700 mb-1">{product.name}</h3>
            <p className="text-leaf-600 font-bold">KES {product.price.toLocaleString()} / {product.unit}</p>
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
              disabled={!product.inStock}
              className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                product.inStock
                  ? 'bg-leaf-600 text-white hover:bg-leaf-700'
                  : 'bg-soil-300 text-soil-500 cursor-not-allowed'
              }`}
            >
              {product.inStock ? 'Submit Order' : 'Out of Stock'}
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

  const product = products.find(p => p.id === parseInt(id))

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
            <span className="text-soil-400 text-lg">Product Image</span>
          </div>
        </div>

        {/* Product Details */}
        <div className="space-y-6">
          <div>
            <span className="inline-block px-3 py-1 bg-leaf-100 text-leaf-700 rounded-full text-sm font-medium mb-3">
              {product.category}
            </span>
            <h1 className="text-3xl md:text-4xl font-bold text-soil-900 mb-2">{product.name}</h1>
            <p className="text-leaf-600 font-bold text-2xl">
              KES {product.price.toLocaleString()} <span className="text-lg font-normal text-soil-600">/ {product.unit}</span>
            </p>
          </div>

          <div className="flex items-center gap-4">
            <span
              className={`inline-block px-4 py-2 rounded-full text-sm font-medium ${
                product.inStock
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
              }`}
            >
              {product.stock}
            </span>
            <span className="text-soil-500 text-sm">
              Last updated: {product.lastUpdated}
            </span>
          </div>

          <div className="bg-soil-50 rounded-xl p-6 border border-soil-200">
            <h2 className="text-xl font-bold text-soil-900 mb-3">Description</h2>
            <p className="text-soil-700 leading-relaxed">{product.description}</p>
          </div>

          <button
            onClick={() => setIsOrderModalOpen(true)}
            disabled={!product.inStock}
            className={`w-full py-4 rounded-xl font-semibold text-lg transition-colors ${
              product.inStock
                ? 'bg-leaf-600 text-white hover:bg-leaf-700 shadow-md hover:shadow-lg'
                : 'bg-soil-300 text-soil-500 cursor-not-allowed'
            }`}
          >
            {product.inStock ? 'Place Order' : 'Out of Stock'}
          </button>

          <div className="bg-aqua-50 rounded-xl p-6 border border-aqua-200">
            <h3 className="font-bold text-aqua-700 mb-2">Pickup Information</h3>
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
