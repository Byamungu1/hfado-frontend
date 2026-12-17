const DepartmentCard = ({customeStyles, title, text, keyActivities }: 
{customeStyles?: string; title: string; text: string; keyActivities: string[] }) => {
  return (
    <div className="bg-soil-100 flex flex-col border-1 border-soil-200 rounded-xl p-3 shadow-md hover:shadow-lg transition-shadow">
      <div className="flex items-center mb-4">
        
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