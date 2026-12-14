import { Link } from "react-router-dom"

const StaffTitle = ({title, description, linkUrl, linkName}: 
{title: string, description?: string, linkUrl?: string, linkName?: string}) => {
    return (
        <div className={`${description ? 'flex-col gap-3' : 'justify-between items-center mb-6'} flex`}>
            <p className="md:text-3xl font-serif text-xl font-bold text-soil-900">{title}</p>
            {linkName && (
                <Link
                to={linkUrl}
                className="px-6 text-xs md:text-base py-3 bg-leaf-600 text-white rounded-lg font-semibold hover:bg-leaf-700 transition-colors"
            >
                {linkName}
            </Link>
            )}

            {description && (
                <p className="text-soil-600">{description}</p>
            )}
            
        </div>
    )
}

export default StaffTitle