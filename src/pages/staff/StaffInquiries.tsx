import { useEffect } from "react"
import { useFetch } from "../../components/hooks/useApi"
import StaffTitle from "../../components/staff/staffTitle"
import { contactInquiryService } from "../../services"
import { Link } from "react-router-dom"
import type { ContactInquiry } from "../../interface/types"

const Inquiry = ({ inquiries, title, hasImages = false }: { inquiries: ContactInquiry[] | undefined, title: string, hasImages?: boolean }) => {

  if (!inquiries?.length) return null
  return (
    <div className="flex flex-col gap-5">
      <h3 className="text-soil-900!">
        {title}
      </h3>
      {inquiries?.map((inquiry) => {
        return (
          <div className={`grid text-sm md:text-base bg-soil-100 border-1 border-soil-200 p-4 shadow-md ${hasImages && 'grid-cols-[110px_1fr] grid-1'}`}>
            {hasImages && (
              <div>
                <img src={inquiry.project_cover_image}
                  className="h-25 w-25 object-cover"
                >
                </img></div>
            )}

            <div className="text-soil-700 flex-col flex gap-3">
              <div className="flex text-nowrap flex-col md:flex-row font-bold md:gap-6 gap-1">
                <span>From: {inquiry.sender_name}</span>
                <span>Phone: {inquiry.sender_contact}</span>
              </div>
              <span>{inquiry.message} </span>
              {inquiry.organization && (
                <span
                  className="text-soil-500"
                >Organiazation: {inquiry.organization}</span>
              )}

              <span
                className="text-soil-500"
              >{inquiry.created_at}</span>
              <span
                className="mt-2"
              >{!inquiry.is_resolved ? <span
                className="bg-leaf-200 px-4 py-2 text-lg rounded-md text-leaf-900 text-center"
              >Resolve</span> : 'Resolved'}</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
const StaffInquiries = () => {
  const { data: inquiries, loading, inguiriesLoading, refetch: fetchInquries } = useFetch<ContactInquiry[]>(contactInquiryService.getAll)


  useEffect(() => {
    fetchInquries(null)
  }, [fetchInquries])

  const specialProjectInquries: ContactInquiry[] | undefined = inquiries?.filter((inquiry) => (
    inquiry.project_id !== null &&
    inquiry.inquiry_type.toLocaleLowerCase() === 'partnership'
  ))

  const bulkOrderInquiries = inquiries?.filter((inquiry) => (
    inquiry.inquiry_type === 'bulk_order'
  ))

  const trainingRequestInquiry = inquiries?.filter((inquiry) => (
    inquiry.inquiry_type === 'training_request'
  ))

  const generalInquiries = inquiries?.filter((inquiry) => (
    inquiry.inquiry_type === 'general_inquiry'
  ))

  if (!inquiries?.length) return (
    <div>
      <StaffTitle
        title="Inquiry Management"
        description="No inquries yet"
      />
      <Link
        to="/staff/dashboad"
        className="inline-flex items-center text-leaf-600 hover:text-leaf-700 font-medium"
      >
        ← Back to dashboard
      </Link>
    </div>
  )

  if (inguiriesLoading) return (
    <div>
      <StaffTitle
        title="Inquiry Management"
        description="No inquries yet"
      />
      <div>
        Fetching...
      </div>
    </div>
  )

  return (
    <div className="space-y-6 mt-13">
      <StaffTitle
        title="Inquiry Management"
        description="Manage customer inquiries"
      />

      <Inquiry
        title="Partnership Inquiry"
        inquiries={specialProjectInquries}
        hasImages={true}
      />
      <Inquiry
        title="Bulk Orders Inquiry"
        inquiries={bulkOrderInquiries}
    
      />
      <Inquiry
        title="Training Request Inquiry"
        inquiries={trainingRequestInquiry}
    
      />
      <Inquiry
        title="General Inquiry"
        inquiries={generalInquiries}
    
      />
    </div>
  )
}

export default StaffInquiries
