import Header from "../components/common/Header"

const DepartmentCard = ({ icon, customeStyles, title, text, keyActivities }) => {
  return (
    <div className="bg-soil-100 mt-5 flex flex-col gap-3 border-1 border-soil-200 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
      <div className="flex items-center mb-4">
        <div className="w-12 h-12 bg-aqua-100 rounded-lg flex items-center justify-center mr-4">
          <span className="text-2xl">🐟</span>
        </div>
        <p className={`${customeStyles && customeStyles} text-xl font-bold text-aqua-700`}>{title}</p>
      </div>
      <p className="text-soil-700 mb-3">
        {text}
      </p>
      <div className="font-serif text-sm text-soil-600">
        Key Activity:
        {keyActivities.map((activity: string) => {
          return (
            <div className="flex font-extrabold flex-row gap-3 font-sans text-sm">
              <span>.</span>
              <span className="font-medium">{activity}</span>
            </div>
          )
        })}

      </div>
    </div>
  )
}

const Card = ({ text, title, listItems = [], isList = false }: { text?: string, title: string, isList?: boolean, listItems?: [] }) => {


  if (!isList) {
    return (
      <div className="bg-soil-100 flex-col flex gap-3 rounded-xl p-6 shadow-m border-1 border-soil-200">
        <p className="text-xl font-bold font-serif text-leaf-700 mb-3">{title}</p>
        <p className="text-soil-700">
          {text}
        </p>
      </div>
    )
  }

  return (
    <div className="bg-soil-100 flex-col flex gap-3 rounded-xl p-6 shadow-md border-1 border-soil-200">
      <p className="text-xl font-bold font-serif text-harvest-700 mb-3">{title}</p>
      {listItems.map((item: string, index: number) => {
        return (
          <p className='text-md text-italic text-soil-700 flex-row flex gap-3'>
            <span className="text-2xl
           text-leaf-600 font-bold">{index + 1}</span>{item}</p>)
      })}

    </div>
  )

}


const AboutUs = () => {
  const LISTS = [{
    coreValues: [
      'Sustainability & Environmental Stewardship',
      'Community Empowerment',
      'Innovation & Continuous Learning',
      'Transparency & Accountability',
      'Collaboration & Partnership'
    ]
  }, {
    revenueSources: [
      'Fresh produce sales',
      'Fish farming operations',
      'Livestock products',
      'Training program fees'
    ]
  }, {
    reinvestmentArea: [
      'Equipment & infrastructure',
      'Farmer training programs',
      'New project development',
      'Community outreach'
    ]
  }
  ]

  const departments = {
    fisheriesKeyActivities: [
      'Fish breeding',
      'feed management',
      'water quality monitoring'
    ],

    agricultureActivities: [
      'Crop rotation',
      'composting',
      'irrigation systems'
    ],
    liveStockKeyActivities: [
      ' Cattle management',
      'poultry farming',
      'animal health'
    ],
    youthTrianingActivities: [
      'Workshops',
      'apprenticeships',
      'skill development'
    ],
    EnvironmentWater: [
      'Water conservation',
      'waste management',
      'reforestation'
    ],

    GenderEmpowerment: [
      'Leadership programs',
      'mentorship',
      'economic inclusion'
    ]


  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <Header title="About Us" desc="Learn more about our organization and mission" />

      {/* Established in Kakuma History */}
      <div className="bg-soil-100 flex flex-col gap-3 rounded-xl p-6 md:p-8 shadow-md border border-soil-200 mb-8">
        <p className="text-2xl font-serif font-bold border-b-1 border-soil-200 text-leaf-700 mb-4">Our History in Kakuma</p>
        <div className="space-y-4 text-soil-700">
          <p>
            HFADO was established in Kakuma, Kenya, as a response to the pressing need for sustainable food security and economic empowerment in the region. Born from the vision of local community leaders, our organization has grown from a small initiative into a comprehensive Community-Based Organization (CBO) that serves hundreds of families.
          </p>
          <p>
            Starting with humble beginnings, we began by focusing on small-scale farming projects that provided fresh produce to local markets. Over the years, we expanded our operations to include aquaculture, livestock management, and comprehensive training programs that equip community members with valuable skills.
          </p>
          <p>
            Today, HFADO stands as a beacon of hope and self-sufficiency in Kakuma, demonstrating how sustainable agriculture can transform lives and build resilient communities. Our journey has been marked by challenges, but our commitment to empowering local communities has never wavered.
          </p>
        </div>
      </div>

      {/* Vision, Mission, and Core Values */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

        <Card
          title='Our Vision'

          text='A self-sustaining agricultural ecosystem 
        where communities thrive through accessible, 
        healthy food and economic opportunities, 
        creating a model of resilience 
        that can be replicated across regions.'/>

        <Card
          title='Our Mission'

          text='To provide fresh, locally-grown produce 
        while supporting sustainable farming practices 
        that benefit both farmers and consumers, through 
        integrated 
        agriculture, aquaculture, and training programs.'/>


        <Card
          title="Core Values"
          listItems={LISTS?.[0]?.coreValues}
          isList={true}
        />
      </div>


      {/* Self-sustaining CBO Revenue Reinvestment Model */}
      <div className="bg-gradient-to-r from-leaf-600 to-leaf-500 rounded-xl p-6 md:p-8 shadow-lg mb-8 text-white">
        <h2 className="text-2xl font-bold font-serif mb-4">Self-Sustaining CBO Revenue Reinvestment Model</h2>
        <div className="space-y-4">
          <p className="opacity-95">
            HFADO operates on a unique self-sustaining model where all revenue generated from our agricultural and aquaculture projects is reinvested back into the community. This approach ensures our long-term viability and maximizes our impact.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">


            <Card title="Revenue Sources"
              listItems={LISTS?.[1]?.revenueSources}
              isList={true}
            />


            <Card title="Reinvestment Area"
              listItems={LISTS?.[2]?.reinvestmentArea}
              isList={true}
            />
          </div>
        </div>
      </div>

      {/* Core Departments */}
      <div className="mb-8">
        <p className="text-3xl font-bold text-soil-900 mb-6">Our Core Departments</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Fisheries */}

          <DepartmentCard
            title="Fisheries"

            icon={<div>ICON</div>}

            text="Manages fish farming operations, 
          pond maintenance, and sustainable aquaculture 
          practices to provide protein-rich food sources."

            keyActivities={departments.fisheriesKeyActivities}
          />

          {/* Agriculture */}

          <DepartmentCard
            title={'Agriculture'}
            icon={<div>Icon</div>}
            text={'Oversees crop cultivation, organic farming practices, and sustainable land management to ensure food security.'}
            keyActivities={departments.agricultureActivities}
          />


          {/* Livestock */}

          <DepartmentCard
            title="Livestock"
            text="Manages animal husbandry, dairy production, and sustainable livestock practices to diversify food sources."
            icon={<div></div>}
            keyActivities={departments.liveStockKeyActivities}
          />

          {/* Training & Education */}

          <DepartmentCard
            title="Training & Education"
            icon={<div></div>}
            text="Provides comprehensive training programs and educational resources to equip community members with agricultural skills."
            keyActivities={departments.youthTrianingActivities}
          />


          {/* Environment & Water */}
          <DepartmentCard
            title="Environment & Water"
            text="Ensures sustainable water management and environmental conservation practices across all operations."
            icon={<div></div>}
            keyActivities={departments.EnvironmentWater}
            customeStyles='text-aqua-800'
          />

          {/* Gender & Youth Empowerment */}

          <DepartmentCard
            title="Gender & Youth Empowerment"
            text="Promotes inclusive participation and provides opportunities for women and youth in agricultural activities."
            icon={<div></div>}
            keyActivities={departments.GenderEmpowerment}
            customeStyles="text-leaf-800"          
            
            />
          
        </div>
      </div>
    </div>
  )
}

export default AboutUs
