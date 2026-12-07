import { Link } from 'react-router-dom'
import { aboutUsService } from '../services'
import { useFetch } from '../components/hooks/useApi';

const HomePage = () => {

  const {data: aboutUsData, loading, error} = useFetch(aboutUsService.getAll());

  console.log('about us data', aboutUsData)
  return (
    <div className="container mx-auto px-4 py-5">
      {/* Hero Banner */}
      <div className="justify-center bg-gradient-to-r from-leaf-600 to-leaf-300 rounded-2xl p-8 md:p-12 mb-8 text-white shadow-lg">
        <p className="text-3xl md:text-5xl font-bold mb-4">Growing Food. Growing Futures</p>
        <p className="text-lg md:text-xl opacity-90 mb-6">Empowering communities through sustainable agriculture and aquaculture projects.</p>
        <div className="flex w-full flex-col sm:flex-row gap-4 mt-6">
          <Link
            to="/produce"
            className="bg-white text-leaf-700 px-6 py-3 rounded-lg font-semibold hover:bg-leaf-50 transition-colors text-center"
          >
            Browse Fresh Produce
          </Link>
          <Link
            to="/projects"
            className="bg-leaf-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-leaf-800 transition-colors text-center"
          >
            Explore Projects
          </Link>
        </div>
      </div>

      {/* Mission and Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-soil-100 flex flex-col rounded-xl p-6 shadow-md gap-2 border border-soil-200">
          <p className="text-2xl font-bold text-leaf-700 mb-3 border-b-1 border-leaf-300">Our Mission</p>
          <p className="text-soil-700 mt-5">
            To provide fresh, locally-grown produce while supporting sustainable farming practices that benefit both farmers and consumers.
          </p>
        </div>
        <div className="bg-soil-100 flex flex-col rounded-xl p-6 shadow-md gap-2 border border-soil-200">
          <p className="text-2xl font-bold text-leaf-700 mb-3 border-b-1 border-leaf-300">Our Vision</p>
          <p className="text-soil-700 mt-5">
            A self-sustaining agricultural ecosystem where communities thrive through accessible, healthy food and economic opportunities.
          </p>
        </div>
      </div>

      {/* Featured Produce Preview */}
      <div className="mb-8">
        <p className="text-3xl font-bold text-soil-900 mb-6">Featured Produce</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { name: 'Fresh Tomatoes', price: '$4.99/kg', stock: 'In Stock', inStock: true },
            { name: 'Organic Lettuce', price: '$2.49/head', stock: 'Low Stock', inStock: true },
            { name: 'Sweet Potatoes', price: '$3.99/kg', stock: 'In Stock', inStock: true },
            { name: 'Fresh Carrots', price: '$1.99/kg', stock: 'In Stock', inStock: true },
            { name: 'Local Honey', price: '$8.99/jar', stock: 'Out of Stock', inStock: false },
            { name: 'Farm Eggs', price: '$5.99/dozen', stock: 'In Stock', inStock: true },
          ].map((item, index) => (
            <div key={index} className="bg-white rounded-xl p-4 shadow-md border border-soil-200 hover:shadow-lg transition-shadow">
              <div className="h-32 bg-soil-100 rounded-lg mb-3 flex items-center justify-center">
                <span className="text-soil-400 text-sm">Product Image</span>
              </div>
              <p className="font-semibold text-soil-900 mb-1">{item.name}</p>
              <p className="text-leaf-600 font-bold mb-2">{item.price}</p>
              <span
                className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                  item.inStock
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                }`}
              >
                {item.stock}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Running vs Unfunded Projects */}
      <div className="mb-8">
        <p className="text-2xl font-bold text-soil-900 mb-6">Project Status</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-soil-50 rounded-xl p-6 shadow-md">
            <p className="text-xl font-bold text-green-700 mb-4">Running Projects</p>
            <div className="space-y-4">
              {[
                { title: 'Community Garden Initiative', funded: 75, id: 'community-garden' },
                { title: 'Aquaculture Expansion', funded: 90, id: 'aquaculture-expansion' },
                { title: 'Youth Farming Program', funded: 100, id: 'youth-farming' },
              ].map((project, index) => (
                <div key={index} className=" relative bg-green-50 rounded-lg overflow-hidden">
                  <div className="h-32 bg-soil-200 flex items-center justify-center">
                    <span className="text-soil-400 text-sm">Project Image</span>
                  </div>
                  <div className="p-4">
                    <h4 className="font-semibold text-soil-900 mb-2">{project.title}</h4>
                    <div className="bg-leaf-600 p-1 rounded-sm flex absolute top-2 right-2 justify-between items-center mb-3">
                      <span className="text-green-600 text-white text-[0.7rem] font-bold">{project.funded}% Funded</span>
                    </div>
                    <Link
                      to={`/projects/${project.id}`}
                      className="inline-block text-green-700 font-medium hover:text-green-800 transition-colors"
                    >
                      Learn More →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-soil-50 rounded-xl p-6 shadow-md">
            <p className="text-xl font-bold text-orange-700 mb-4">Unfunded Projects</p>
            <div className="space-y-4">
              {[
                { title: 'Solar Irrigation System', funded: 15, id: 'solar-irrigation' },
                { title: 'Greenhouse Construction', funded: 30, id: 'greenhouse' },
                { title: 'Organic Certification', funded: 5, id: 'organic-cert' },
              ].map((project, index) => (
                <div key={index} className="relative bg-orange-50 rounded-lg overflow-hidden">
                  <div className="h-32 bg-soil-200 flex items-center justify-center">
                    <span className="text-soil-400 text-sm">Project Image</span>
                  </div>
                  <div className="p-4">
                    <h4 className="font-semibold text-soil-900 mb-2">{project.title}</h4>
                    <div className="bg-orange-600 p-1 rounded-sm flex absolute top-2 right-2 justify-between items-center mb-3">
                      <span className="text-white text-[0.7rem] font-bold">{project.funded}% Funded</span>
                    </div>
                    <Link
                      to={`/projects/${project.id}`}
                      className="inline-block text-orange-700 font-medium hover:text-orange-800 transition-colors"
                    >
                      Learn More →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Impact/Self-Sustainability Strip */}
      <div className="bg-gradient-to-r from-leaf-600 to-green-500 rounded-2xl p-8 text-white shadow-lg">
        <p className="text-3xl font-bold mb-6 text-center">Our Impact</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-4xl font-bold mb-2">50+</div>
            <div className="text-sm opacity-90">Local Farmers Supported</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">10K+</div>
            <div className="text-sm opacity-90">Kg of Produce Sold</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">15</div>
            <div className="text-sm opacity-90">Active Projects</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">85%</div>
            <div className="text-sm opacity-90">Self-Sustainability Rate</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage
