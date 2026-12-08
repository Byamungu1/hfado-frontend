import { useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/common/Header'
import { produceItemService } from '../services'
import { useFetch } from '../components/hooks/useApi'
import { useEffect } from 'react'
import type { ProduceItem } from '../services/types'
import { ProduceSkeleton } from '../components/common/Skeleton'

const StockBadge = ({stock, inStock, bigScreen = false}: 
{stock: string, inStock: boolean, bigScreen: boolean}) => {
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

const Produce = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const { data: products, loading, error, refetch: fetchProduceData } = useFetch<ProduceItem[]>(produceItemService.getAll)

  useEffect(() => {
    fetchProduceData(null)
  }, [fetchProduceData])

  const filteredProducts = selectedCategory === 'All'
    ? products || []
    : (products || []).filter(product => {
        const categoryMap: Record<string, string> = {
          'Vegetables': 'vegetable',
          'Fingerlings & Fish': 'fish_fingerlings',
          'Chicken': 'chicken',
          'Eggs': 'eggs',
          'Goats': 'goats'
        }
        return product.category === categoryMap[selectedCategory]
      })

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
        {loading ? (
          Array.from({ length: 8 }).map((_, index) => (
            <ProduceSkeleton key={index} />
          ))
        ) : (
          filteredProducts.map((product) => (
            <Link
              key={product.id}
              to={`/produce/${product.id}`}
              className="bg-white rounded-xl shadow-md border border-soil-200 hover:shadow-lg transition-all duration-200 overflow-hidden group"
            >
              <div className="h-48 bg-soil-100 flex items-center justify-center relative overflow-hidden">
                {product.image_url ? (
                  <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-soil-400 text-sm">Product Image</span>
                )}
                <div className="absolute inset-0 bg-leaf-600/0 group-hover:bg-leaf-600/10 transition-colors duration-200" />
              </div>
              <div className="p-4 flex flex-col gap-2">
                <div className="flex justify-between items-start mb-2">
                  <p className="font-semibold text-soil-900 text-lg">{product.name}</p>
                  <div className="hidden sm:block">
                    <StockBadge
                      stock={product.stock_status === 'in_stock' ? 'In Stock' : product.stock_status === 'harvest_soon' ? 'Harvest Soon' : 'Out of Stock'}
                      inStock={product.stock_status === 'in_stock'}
                      bigScreen={true}
                    />
                  </div>
                </div>
                <div className="text-leaf-600 font-bold text-lg flex flex-col md:flex-row gap-2 mb-2">
                  KES {product.price.toLocaleString()} / {product.unit}
                  <div className="sm:hidden">
                    <StockBadge
                      stock={product.stock_status === 'in_stock' ? 'In Stock' : product.stock_status === 'harvest_soon' ? 'Harvest Soon' : 'Out of Stock'}
                      inStock={product.stock_status === 'in_stock'}
                      bigScreen={false}
                    />
                  </div>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>

      {!loading && filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-soil-600 text-lg">No products found in this category.</p>
        </div>
      )}
    </div>
  )
}

export default Produce
