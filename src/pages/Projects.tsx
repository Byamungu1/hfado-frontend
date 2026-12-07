import { useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/common/Header'

const statusTabs = [
  'Running Projects',
  'Projects Awaiting Funding'
]

const projects = [
  {
    id: 1,
    slug: 'community-garden-initiative',
    title: 'Community Garden Initiative',
    status: 'Running',
    department: 'Agriculture',
    location: 'Kakuma Refugee Camp',
    summary: 'Establishing sustainable community gardens to provide fresh vegetables and training for local families.',
    objective: 'To create 50 community garden plots that serve 200 families with fresh produce and agricultural training.',
    targetBeneficiaries: '200 families, 500+ individuals',
    fundingNeededKES: 500000,
    fundingProgress: 75,
    fundingProgressNote: '75% funded through partner grants. Need additional KES 125,000 for irrigation equipment.',
    coverImageUrl: 'community-garden',
    partners: ['UNHCR', 'Local NGOs']
  },
  {
    id: 2,
    slug: 'aquaculture-expansion',
    title: 'Aquaculture Expansion',
    status: 'Running',
    department: 'Fisheries',
    location: 'Kakuma Town',
    summary: 'Expanding fish farming operations to increase protein availability and create economic opportunities.',
    objective: 'Expand from 5 to 15 fish ponds, producing 5,000kg of fish annually and creating 30 jobs.',
    targetBeneficiaries: '30 direct beneficiaries, 500+ community members',
    fundingNeededKES: 800000,
    fundingProgress: 90,
    fundingProgressNote: '90% funded. Need KES 80,000 for fingerling procurement and feed.',
    partners: ['FAO', 'County Government']
  },
  {
    id: 3,
    slug: 'youth-farming-program',
    title: 'Youth Farming Program',
    status: 'Running',
    department: 'Training & Education',
    location: 'Multiple sites in Kakuma',
    summary: 'Training and empowering youth in modern agricultural practices and entrepreneurship.',
    objective: 'Train 100 youth in sustainable farming and business skills, enabling them to start their own agricultural ventures.',
    targetBeneficiaries: '100 youth aged 18-30',
    fundingNeededKES: 350000,
    fundingProgress: 100,
    fundingProgressNote: 'Fully funded. Program successfully launched with 75 enrolled participants.',
    partners: ['Mastercard Foundation', 'Youth Empowerment NGOs']
  },
  {
    id: 4,
    slug: 'solar-irrigation-system',
    title: 'Solar Irrigation System',
    status: 'Awaiting Funding',
    department: 'Environment & Water',
    location: 'Kakuma Agricultural Zone',
    summary: 'Installing solar-powered irrigation systems to reduce dependency on fuel and ensure consistent water supply.',
    objective: 'Install 10 solar irrigation systems serving 200 acres of farmland, reducing operational costs by 60%.',
    targetBeneficiaries: '150 farmers, 200+ acres of farmland',
    fundingNeededKES: 1200000,
    fundingProgress: 15,
    fundingProgressNote: '15% funded from initial community contributions. Seeking KES 1,020,000 for full implementation.',
    partners: ['None yet - seeking partners']
  },
  {
    id: 5,
    slug: 'greenhouse-construction',
    title: 'Greenhouse Construction',
    status: 'Awaiting Funding',
    department: 'Agriculture',
    location: 'Kakuma Refugee Camp',
    summary: 'Building greenhouses to enable year-round crop production and protect against harsh weather conditions.',
    objective: 'Construct 5 greenhouses (500m² each) for high-value vegetable production throughout the year.',
    targetBeneficiaries: '50 families, direct employment for 15',
    fundingNeededKES: 750000,
    fundingProgress: 30,
    fundingProgressNote: '30% funded. Need KES 525,000 for materials and construction labor.',
    partners: ['Local construction firm (in-kind support)']
  },
  {
    id: 6,
    slug: 'organic-certification',
    title: 'Organic Certification Program',
    status: 'Awaiting Funding',
    department: 'Agriculture',
    location: 'Kakuma Region',
    summary: 'Obtaining organic certification for HFADO produce to access premium markets and increase farmer incomes.',
    objective: 'Achieve organic certification for 10 core crops, enabling 20% price premium and market expansion.',
    targetBeneficiaries: '50 farmers, HFADO cooperative members',
    fundingNeededKES: 450000,
    fundingProgress: 5,
    fundingProgressNote: '5% funded for initial assessment. Need KES 427,500 for certification process and training.',
    partners: ['None yet - seeking certification body partnerships']
  },
  {
    id: 7,
    slug: 'livestock-health-program',
    title: 'Livestock Health Program',
    status: 'Running',
    department: 'Livestock',
    location: 'Kakuma Pastoral Zones',
    summary: 'Improving livestock health through vaccination, nutrition, and veterinary care services.',
    objective: 'Provide regular veterinary care to 500 livestock units, reducing mortality by 40% and increasing productivity.',
    targetBeneficiaries: '100 livestock owners, 500+ animals',
    fundingNeededKES: 600000,
    fundingProgress: 85,
    fundingProgressNote: '85% funded. Need KES 90,000 for vaccine procurement and mobile clinic equipment.',
    partners: ['Veterinary Services Kenya', 'World Animal Protection']
  },
  {
    id: 8,
    slug: 'women-agricultural-cooperative',
    title: 'Women Agricultural Cooperative',
    status: 'Running',
    department: 'Gender & Youth Empowerment',
    location: 'Kakuma Refugee Camp',
    summary: 'Empowering women through collective farming, marketing, and financial management training.',
    objective: 'Establish a women-led cooperative with 100 members, managing 50 acres and generating collective income.',
    targetBeneficiaries: '100 women, 500+ family members',
    fundingNeededKES: 400000,
    fundingProgress: 65,
    fundingProgressNote: '65% funded. Need KES 140,000 for marketing support and storage facilities.',
    partners: ['UN Women', 'Women in Agriculture Network']
  }
]

const Projects = () => {
  const [selectedStatus, setSelectedStatus] = useState('Running Projects')

  const filteredProjects = projects.filter(project => {
    if (selectedStatus === 'Running Projects') {
      return project.status === 'Running'
    } else {
      return project.status === 'Awaiting Funding'
    }
  })

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <Header title="Our Projects" 
      desc="Support our initiatives to empower communities through sustainable agriculture"/>

      {/* Status Tabs */}
      <div className="flex gap-2 items-center overflow-hidden mb-8">
        {statusTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setSelectedStatus(tab)}
            className={`
              px-3 py-3 overflow-hidden rounded-lg font-medium transition-all duration-200 whitespace-nowrap
              ${selectedStatus === tab
                ? 'bg-leaf-600 text-white shadow-md'
                : 'bg-white text-soil-800 hover:bg-leaf-50 border border-soil-200'
              }
            `}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Project Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <Link
            key={project.id}
            to={`/projects/${project.slug}`}
            className="bg-white rounded-xl shadow-md border border-soil-200 hover:shadow-lg transition-all duration-200 overflow-hidden group"
          >
            {/* Cover Image */}
            <div className="h-48 bg-soil-100 flex items-center justify-center relative overflow-hidden">
              <span className="text-soil-400 text-sm">Project Image</span>
              <div className="absolute inset-0 bg-leaf-600/0 group-hover:bg-leaf-600/10 transition-colors duration-200" />
              {/* Status Badge */}
              <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-medium ${
                project.status === 'Running'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-orange-100 text-orange-800'
              }`}>
                {project.status}
              </div>
            </div>

            {/* Content */}
            <div className="p-5">
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-block px-2 py-1 bg-leaf-100 text-leaf-700 rounded text-xs font-medium">
                  {project.department}
                </span>
              </div>
              <p className="font-semibold text-soil-900 text-lg mb-2 line-clamp-2">{project.title}</p>
              <p className="text-soil-600 text-sm mb-3 line-clamp-2">{project.summary}</p>

              {/* Location */}
              <div className="flex items-center text-soil-500 text-sm mb-3">
                <span className="mr-1">📍</span>
                <span>{project.location}</span>
              </div>

              {/* Funding Progress */}
              <div className="mb-3">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-soil-600">Funding Progress</span>
                  <span className={`font-bold ${project.fundingProgress >= 100 ? 'text-green-600' : 'text-leaf-600'}`}>
                    {project.fundingProgress}%
                  </span>
                </div>
                <div className="w-full bg-soil-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      project.fundingProgress >= 100
                        ? 'bg-green-500'
                        : project.fundingProgress >= 50
                        ? 'bg-leaf-500'
                        : 'bg-orange-500'
                    }`}
                    style={{ width: `${project.fundingProgress}%` }}
                  />
                </div>
              </div>

              {/* Target Beneficiaries */}
              <div className="text-soil-500 text-sm mb-4">
                <span className="font-medium">Beneficiaries:</span> {project.targetBeneficiaries}
              </div>

              {/* CTA */}
              <div className="flex gap-2">
                {project.status === 'Running' ? (
                  <button className="flex-1 bg-aqua-600 text-white py-2 rounded-lg font-medium hover:bg-aqua-700 transition-colors text-sm">
                    Partner
                  </button>
                ) : (
                  <button className="flex-1 bg-leaf-600 text-white py-2 rounded-lg font-medium hover:bg-leaf-700 transition-colors text-sm">
                    Fund This Project
                  </button>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-12">
          <p className="text-soil-600 text-lg">No projects found in this category.</p>
        </div>
      )}
    </div>
  )
}

export default Projects
