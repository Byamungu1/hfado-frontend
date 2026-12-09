import { Link } from 'react-router-dom'
import { produceItemService } from '../../services'
import { useFetch } from '../../components/hooks/useApi'
import { useEffect } from 'react'
import type { ProduceItem } from '../../services/types'

const StaffProduce = () => {
  const { data: products, loading, refetch: fetchProduceData } = useFetch<ProduceItem[]>(produceItemService.getAll)

  useEffect(() => {
    fetchProduceData(null)
  }, [fetchProduceData])

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-soil-900">Produce Management</h1>
        <Link
          to="/staff/produce/add"
          className="px-6 py-3 bg-leaf-600 text-white rounded-lg font-semibold hover:bg-leaf-700 transition-colors"
        >
          Add New Produce
        </Link>
      </div>

      {loading ? (
        <div className="animate-pulse space-y-4">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="h-20 bg-soil-200 rounded-lg" />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-md border border-soil-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-soil-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-soil-900">Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-soil-900">Category</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-soil-900">Price</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-soil-900">Stock Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-soil-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-soil-200">
              {products?.map((product) => (
                <tr key={product.id} className="hover:bg-soil-50">
                  <td className="px-6 py-4 text-sm text-soil-900">{product.name}</td>
                  <td className="px-6 py-4 text-sm text-soil-600">{product.category}</td>
                  <td className="px-6 py-4 text-sm text-soil-900">KES {product.price.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      product.stock_status === 'in_stock' ? 'bg-green-100 text-green-800' :
                      product.stock_status === 'harvest_soon' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {product.stock_status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <button className="text-leaf-600 hover:text-leaf-700 font-medium">Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default StaffProduce
