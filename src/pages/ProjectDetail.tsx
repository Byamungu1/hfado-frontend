import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'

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
    partners: ['UNHCR', 'Local NGOs'],
    startDate: 'January 2024',
    expectedCompletion: 'December 2025',
    keyActivities: [
      'Land preparation and plot allocation',
      'Training workshops on sustainable farming',
      'Seed distribution and planting',
      'Irrigation system installation',
      'Harvest and market access support'
    ],
    impactMetrics: [
      '50 garden plots established',
      '200 families receiving fresh produce',
      '100+ community members trained',
      '15,000 kg of vegetables produced'
    ]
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
    coverImageUrl: 'aquaculture-expansion',
    partners: ['FAO', 'County Government'],
    startDate: 'March 2024',
    expectedCompletion: 'June 2025',
    keyActivities: [
      'Pond construction and lining',
      'Water quality management system',
      'Fingerling stocking',
      'Feed management training',
      'Harvest and market development'
    ],
    impactMetrics: [
      '10 new fish ponds constructed',
      '30 direct jobs created',
      '3,000 kg of fish produced to date',
      '500+ community members with improved protein access'
    ]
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
    coverImageUrl: 'youth-farming',
    partners: ['Mastercard Foundation', 'Youth Empowerment NGOs'],
    startDate: 'February 2024',
    expectedCompletion: 'February 2025',
    keyActivities: [
      'Agricultural training workshops',
      'Business development sessions',
      'Practical field experience',
      'Mentorship program',
      'Startup support and micro-grants'
    ],
    impactMetrics: [
      '75 youth enrolled and training',
      '30 business plans developed',
      '15 youth launched agribusinesses',
      '90% completion rate'
    ]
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
    coverImageUrl: 'solar-irrigation',
    partners: ['None yet - seeking partners'],
    startDate: 'Pending funding',
    expectedCompletion: '12 months after funding',
    keyActivities: [
      'Site assessment and design',
      'Solar panel procurement',
      'Pump system installation',
      'Farmer training on solar maintenance',
      'Monitoring and evaluation'
    ],
    impactMetrics: [
      '10 solar irrigation systems installed',
      '200 acres with reliable irrigation',
      '60% reduction in fuel costs',
      '150 farmers with improved water access'
    ]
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
    coverImageUrl: 'greenhouse',
    partners: ['Local construction firm (in-kind support)'],
    startDate: 'Pending funding',
    expectedCompletion: '8 months after funding',
    keyActivities: [
      'Site preparation and foundation',
      'Greenhouse frame construction',
      'Covering and ventilation installation',
      'Irrigation and climate control setup',
      'Crop planting and management training'
    ],
    impactMetrics: [
      '5 greenhouses (2,500m² total)',
      'Year-round vegetable production',
      '50 families with increased income',
      '15 direct construction jobs'
    ]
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
    coverImageUrl: 'organic-cert',
    partners: ['None yet - seeking certification body partnerships'],
    startDate: 'Pending funding',
    expectedCompletion: '18 months after funding',
    keyActivities: [
      'Initial farm assessment',
      'Documentation and record-keeping system',
      'Training on organic standards',
      'Certification audit',
      'Market development for organic produce'
    ],
    impactMetrics: [
      '10 crops organically certified',
      '20% price premium achieved',
      '50 farmers with organic certification',
      'Access to premium urban markets'
    ]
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
    coverImageUrl: 'livestock-health',
    partners: ['Veterinary Services Kenya', 'World Animal Protection'],
    startDate: 'April 2024',
    expectedCompletion: 'April 2025',
    keyActivities: [
      'Vaccination campaigns',
      'Nutrition supplementation',
      'Mobile veterinary clinics',
      'Farmer training on animal health',
      'Disease surveillance and reporting'
    ],
    impactMetrics: [
      '300+ animals vaccinated',
      '35% reduction in mortality',
      '100 livestock owners served',
      '2 mobile clinics operational'
    ]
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
    coverImageUrl: 'women-coop',
    partners: ['UN Women', 'Women in Agriculture Network'],
    startDate: 'January 2024',
    expectedCompletion: 'December 2025',
    keyActivities: [
      'Cooperative formation and registration',
      'Leadership and governance training',
      'Collective farming operations',
      'Marketing and sales development',
      'Financial management and savings'
    ],
    impactMetrics: [
      '75 women cooperative members',
      '35 acres under collective cultivation',
      'KES 500,000 in collective sales',
      '25 women in leadership positions'
    ]
  }
]

const FundModal = ({ isOpen, onClose, project }) => {
  const [formData, setFormData] = useState({
    donorName: '',
    email: '',
    phone: '',
    amount: 10000,
    message: ''
  })

  if (!isOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Funding submitted:', { ...formData, projectId: project.id })
    alert('Thank you for your interest in funding this project! We will contact you shortly.')
    onClose()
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
              Funding Goal: KES {project.fundingNeededKES.toLocaleString()}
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
              className="w-full py-3 rounded-lg font-semibold bg-leaf-600 text-white hover:bg-leaf-700 transition-colors"
            >
              Submit Contribution
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

const PartnerModal = ({ isOpen, onClose, project }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    partnershipType: 'fund',
    message: ''
  })

  if (!isOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Partnership submitted:', { ...formData, projectId: project.id })
    alert('Thank you for your interest in partnering with us! We will contact you shortly.')
    onClose()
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
              className="w-full py-3 rounded-lg font-semibold bg-aqua-600 text-white hover:bg-aqua-700 transition-colors"
            >
              Submit Partnership Inquiry
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

const ProjectDetail = () => {
  const { slug } = useParams()
  const [isFundModalOpen, setIsFundModalOpen] = useState(false)
  const [isPartnerModalOpen, setIsPartnerModalOpen] = useState(false)

  const project = projects.find(p => p.slug === slug)

  if (!project) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-soil-600">Project not found.</p>
        <Link to="/projects" className="text-leaf-600 hover:text-leaf-700">Back to Projects</Link>
      </div>
    )
  }

  const remainingAmount = project.fundingNeededKES - (project.fundingNeededKES * project.fundingProgress / 100)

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
              <span className="text-soil-400 text-lg">Project Cover Image</span>
            </div>
          </div>

          {/* Project Header */}
          <div className="bg-soil-100 rounded-xl shadow-md border border-soil-200 p-6">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                project.status === 'Running'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-orange-100 text-orange-800'
              }`}>
                {project.status}
              </span>
              <span className="inline-block px-3 py-1 bg-leaf-100 text-leaf-700 rounded-full text-sm font-medium">
                {project.department}
              </span>
            </div>
            <p className="py-20 text-3xl md:text-5xl font-bold font-serif text-soil-900 mb-4">{project.title}</p>
            <div className="flex items-center text-soil-600 mb-4">
              <span className="mr-1">📍</span>
              <span>{project.location}</span>
            </div>
            <p className="text-soil-700 text-lg font-sans leading-relaxed">{project.summary}</p>
          </div>

          {/* Objective */}
          <div className="bg-soil-100 flex flex-col gap-3 rounded-xl shadow-md border border-soil-200 p-6">
            <p className="text-2xl font-serif font-bold text-soil-900 mb-4">Objective</p>
            <p className="text-soil-700 leading-relaxed">{project.objective}</p>
          </div>

          {/* Key Activities */}
          <div className="bg-soil-100 flex flex-col gap-3 rounded-xl shadow-md border border-soil-200 p-6">
            <p className="text-2xl font-serif font-bold text-soil-900 mb-4">Key Activities</p>
            <ul className="space-y-3">
              {project.keyActivities.map((activity, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-leaf-600 mr-3 mt-1">✓</span>
                  <span className="text-soil-700">{activity}</span>
                </li>
              ))}
            </ul>
          </div>

          
           {/* Target Beneficiaries */}
          <div className="bg-soil-100 flex flex-col gap-3 rounded-xl shadow-md border border-soil-200 p-6">
            <p className="text-2xl  font-serif font-bold text-soil-900 mb-3">Target Beneficiaries</p>
            <p className="text-soil-700">{project.targetBeneficiaries}</p>
          </div>

          {/* Impact Metrics */}
          <div className="bg-soil-100 flex flex-col gap-3 rounded-xl shadow-md border border-soil-200 p-6">
            <p className="text-2xl font-bold text-soil-900 font-serif mb-4">Impact Metrics</p>
            <div className="grid grid-cols-2 sm:grid-cols-2 gap-4">
              {project.impactMetrics.map((metric, index) => (
                <div key={index} className="bg-leaf-50 rounded-lg p-4 border border-leaf-200">
                  <p className="text-leaf-700 font-semibold">{metric}</p>
                </div>
              ))}
            </div>
          </div>

          
          {/* Partners */}
          <div className="bg-soil-100 flex flex-col gap-3 rounded-xl shadow-md border border-soil-200 p-6">
            <p className="text-2xl font-bold font-serif text-soil-900 mb-3">Partners</p>
            <ul className="space-y-2">
              {project.partners.map((partner, index) => (
                <li key={index} className="text-soil-700 text-sm">• {partner}</li>
              ))}
            </ul>
          </div>

           {/* Timeline */}
          <div className="bg-soil-100 flex flex-col gap-3 rounded-xl shadow-md border border-soil-200 p-6">
            <p className="text-2xl font-bold font-serif text-soil-900 mb-4">Timeline</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-soil-500 text-sm mb-1">Start Date</p>
                <p className="text-soil-700 font-medium">{project.startDate}</p>
              </div>
              <div>
                <p className="text-soil-500 text-sm mb-1">Expected Completion</p>
                <p className="text-soil-700 font-medium">{project.expectedCompletion}</p>
              </div>
            </div>
          </div>

          {/* Download Project Document */}
          <div className="bg-soil-100 rounded-xl flex flex-col gap-3 shadow-md border border-soil-200 p-6">
            <p className="text-2xl font-bold font-serif text-soil-900 mb-4">Project Documentation</p>
            <p className="text-soil-700 mb-4">
              Download the complete project document including detailed budget breakdown, implementation plan, and impact assessment.
            </p>
            <button
              onClick={() => alert(`Downloading ${project.title} project document...`)}
              className="inline-flex items-center gap-2 bg-leaf-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-leaf-700 transition-colors shadow-md"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              Download Project PDF
            </button>
          </div>
        </div>

        
        </div>

        {/* Sidebar */}
        <nav className="lg:fixed mt-6 lg:mt-0 top-3 right-2 lg:w-[26.5%] space-y-6">
          {/* Funding Card */}
          <div className="bg-soil-100 rounded-xl shadow-md border border-soil-200 p-6 sticky top-4">
            <p className="text-xl font-bold font-serif text-soil-900 mb-4">Funding Progress</p>

            <div className="mb-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-soil-600">Progress</span>
                <span className={`font-bold text-lg ${project.fundingProgress >= 100 ? 'text-green-600' : 'text-leaf-600'}`}>
                  {project.fundingProgress}%
                </span>
              </div>
              <div className="w-full bg-soil-200 rounded-full h-3">
                <div
                  className={`h-3 rounded-full transition-all ${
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

            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-soil-600">Funding Goal</span>
                <span className="font-semibold text-soil-900">KES {project.fundingNeededKES.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-soil-600">Raised</span>
                <span className="font-semibold text-leaf-600">
                  KES {(project.fundingNeededKES * project.fundingProgress / 100).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-soil-600">Remaining</span>
                <span className="font-semibold text-orange-600">
                  KES {remainingAmount.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="bg-aqua-50 rounded-lg p-4 border border-aqua-200 mb-6">
              <p className="text-soil-700 text-sm">{project.fundingProgressNote}</p>
            </div>

            {project.status === 'Awaiting Funding' ? (
              <div className="space-y-3">
                <button
                  onClick={() => setIsFundModalOpen(true)}
                  className="w-full py-3 rounded-lg font-semibold bg-leaf-600 text-white hover:bg-leaf-700 transition-colors shadow-md"
                >
                  Fund This Project
                </button>
                <button
                  onClick={() => setIsPartnerModalOpen(true)}
                  className="w-full py-3 rounded-lg font-semibold bg-aqua-600 text-white hover:bg-aqua-700 transition-colors shadow-md"
                >
                  Partner With Us
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsPartnerModalOpen(true)}
                className="w-full py-3 rounded-lg font-semibold bg-aqua-600 text-white hover:bg-aqua-700 transition-colors shadow-md"
              >
                Partner With Us
              </button>
            )}
          </div>

      </nav>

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
