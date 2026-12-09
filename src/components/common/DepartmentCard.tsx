const DepartmentCard = ({ icon, customeStyles, title, text, keyActivities }: 
{ icon: string; customeStyles?: string; title: string; text: string; keyActivities: string[] }) => {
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

export default DepartmentCard