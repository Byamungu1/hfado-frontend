import { useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/common/Header'

const StockBadge = ({stock, inStock, bigScreen = false}) => {
  return (

      <span
        className={`px-2 py-1 rounded-full ${bigScreen ? 'w-[40%]' : 'w-[60%]'} text-center text-nowrap text-xs font-medium ${inStock
            ? 'bg-green-100 text-green-800'
            : 'bg-red-100 text-red-800'
          }`}
      >
        {stock}
      </span>
    
  )
}

const categories = [
  'All',
  'Vegetables',
  'Fingerlings & Fish',
  'Chicken',
  'Eggs',
  'Goats'
]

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

const Produce = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(product => product.category === selectedCategory)

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <Header title="Fresh Produce"
        desc="Explore our fresh, locally-grown produce and livestock" />

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 mb-8 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`
              px-4 py-2 rounded-lg font-medium transition-all duration-200 whitespace-nowrap
              ${selectedCategory === category
                ? 'bg-leaf-600 text-white shadow-md'
                : 'bg-white text-soil-800 hover:bg-leaf-50 border border-soil-200'
              }
            `}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <Link
            key={product.id}
            to={`/produce/${product.id}`}
            className="bg-white rounded-xl shadow-md border border-soil-200 hover:shadow-lg transition-all duration-200 overflow-hidden group"
          >
            <div className="h-48 bg-soil-100 flex items-center justify-center relative overflow-hidden">
              <span className="text-soil-400 text-sm">Product Image</span>
              <div className="absolute inset-0 bg-leaf-600/0 group-hover:bg-leaf-600/10 transition-colors duration-200" />
            </div>
            <div className="p-4 flex flex-col gap-2">
              <div className="flex justify-between items-start mb-2">
                <p className="font-semibold text-soil-900 text-lg">{product.name}</p>
                <div className="hidden sm:block">
                <StockBadge stock={product.stock} inStock={product.inStock} bigScreen={true} />
                </div>
              </div>
              <div className="text-leaf-600 font-bold text-lg flex flex-col md:flex-row gap-2 mb-2">
                KES {product.price.toLocaleString()} 
                <div className="sm:hidden">
                <StockBadge stock={product.stock} inStock={product.inStock} bigScreen={false} />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-soil-600 text-lg">No products found in this category.</p>
        </div>
      )}
    </div>
  )
}

export default Produce
