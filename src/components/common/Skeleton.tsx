export const ProduceSkeleton = () => {
  return (
    <div className="bg-white rounded-xl shadow-md border border-soil-200 overflow-hidden">
      <div className="h-48 bg-soil-200 animate-pulse" />
      <div className="p-4 flex flex-col gap-2">
        <div className="h-6 bg-soil-200 rounded animate-pulse w-3/4" />
        <div className="h-5 bg-soil-200 rounded animate-pulse w-1/2" />
        <div className="h-6 bg-soil-200 rounded animate-pulse w-1/3" />
      </div>
    </div>
  )
}

export const ProjectSkeleton = () => {
  return (
    <div className="bg-white rounded-xl shadow-md border border-soil-200 overflow-hidden">
      <div className="h-48 bg-soil-200 animate-pulse relative">
        <div className="absolute top-3 right-3 h-6 w-20 bg-soil-200 rounded-full animate-pulse" />
      </div>
      <div className="p-5">
        <div className="h-5 bg-soil-200 rounded animate-pulse w-1/3 mb-2" />
        <div className="h-6 bg-soil-200 rounded animate-pulse w-3/4 mb-2" />
        <div className="h-4 bg-soil-200 rounded animate-pulse w-full mb-3" />
        <div className="h-4 bg-soil-200 rounded animate-pulse w-1/2 mb-3" />
        <div className="h-4 bg-soil-200 rounded animate-pulse w-full mb-4" />
        <div className="h-2 bg-soil-200 rounded-full animate-pulse w-full mb-1" />
        <div className="h-2 bg-soil-200 rounded-full animate-pulse w-2/3 mb-4" />
        <div className="h-8 bg-soil-200 rounded animate-pulse w-full" />
      </div>
    </div>
  )
}
