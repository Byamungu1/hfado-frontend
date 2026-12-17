import { useEffect, useState } from "react"
import type { Dispatch, SetStateAction } from 'react';
import { useFetch, useUpdate } from "../../components/hooks/useApi"
import StaffTitle from "../../components/staff/staffTitle"
import { contactInquiryService } from "../../services"
import { Link } from "react-router-dom"
import type { ContactInquiry } from "../../interface/types"
import useHandleSubmit from "../../components/hooks/useHandleSubmit"

const Inquiry = ({inquiries, fetchInquries, setFormData, title, handleSubmit, isSubmitting, hasImages = false }:
  {
    inquiries: ContactInquiry[] | undefined, title: string,
    handleSubmit: (e: React.FormEvent) => Promise<void>,
    isSubmitting: boolean, setFormData: Dispatch<SetStateAction<{
      is_resolved: boolean,
      inquiry_type: string,
      id: string
    }>>, fetchInquries: (arg: any) => Promise<boolean>, hasImages?: boolean
  }) => {

  if (!inquiries?.length) return null
  return (
    <div
    className="flex flex-col gap-5">
      <h3 className="text-soil-900!">
        {title}
      </h3>
      {inquiries?.map((inquiry) => {
        return (

          <div 
          key={inquiry.id}
          className={`grid text-sm md:text-base bg-soil-100 border-1 border-soil-200 p-4 shadow-md ${hasImages && 'grid-cols-[110px_1fr] grid-1'}`}>
            {hasImages && (
              <div>
                <img src={inquiry.project_cover_image}
                  className="h-25 w-25 object-cover"
                >
                </img></div>
            )}

            <form
              onSubmit={async(e) => {
                const setData = async()=>{
                  setFormData({
                  is_resolved: true,
                  id: inquiry.id.toString() as string,
                  inquiry_type: inquiry.inquiry_type
                })
                }
                await setData()
                await handleSubmit(e)
                fetchInquries(null)
              }}
              className="text-soil-700 flex-col flex gap-3">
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
              >{!inquiry.is_resolved ? (<button
                type="submit"
                className="bg-leaf-200 px-4 py-2 text-lg rounded-md text-leaf-900 text-center"

              >{isSubmitting ? '...': 'Resolve'}</button> ): 'Resolved'}</span>
            </form>
          </div>
        )
      })}
    </div>
  )
}
const StaffInquiries = () => {
  const { data: inquiries, loading, inguiriesLoading, refetch: fetchInquries } = useFetch<ContactInquiry[]>(contactInquiryService.getAll)

  const [formData, setFormData] = useState({
    is_resolved: false,
    inquiry_type: '',
    id: ''
  })

  const preparedFormData = () => {
    const dataToSend = new FormData()

    dataToSend.append('is_resolved', formData.is_resolved)
    dataToSend.append('inquiry_type', formData?.inquiry_type?.toLocaleLowerCase())
    dataToSend.append('id', formData.id)

    return dataToSend
  }

  const { execute: updateInquiry } = useUpdate(contactInquiryService.update)

  const { handleSubmit, isSubmitting } = useHandleSubmit(
    updateInquiry,
    '/staff/inquiries',
    preparedFormData,
    true
  )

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
    inquiry.inquiry_type === 'training'
  ))

  const generalInquiries = inquiries?.filter((inquiry) => (
    inquiry.inquiry_type === 'general'
  ))
  const fundingInquiries = inquiries?.filter((inquiry) => (
    inquiry.inquiry_type === 'funding'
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
        title="Funding Inquiry"
        inquiries={fundingInquiries}
        handleSubmit={handleSubmit}
        hasImages={true}
        isSubmitting={isSubmitting}
        setFormData={setFormData}
        fetchInquries={fetchInquries}

      />
      <Inquiry
        title="Partnership Inquiry"
        inquiries={specialProjectInquries}
        handleSubmit={handleSubmit}
        hasImages={true}
        isSubmitting={isSubmitting}
        setFormData={setFormData}
        fetchInquries={fetchInquries}

      />
      <Inquiry
        title="Bulk Orders Inquiry"
        inquiries={bulkOrderInquiries}
        handleSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        setFormData={setFormData}
        fetchInquries={fetchInquries}

      />
      <Inquiry
        title="Training Request Inquiry"
        inquiries={trainingRequestInquiry}
        handleSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        setFormData={setFormData}
        fetchInquries={fetchInquries}

      />
      <Inquiry
        title="General Inquiry"
        inquiries={generalInquiries}
        handleSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        setFormData={setFormData}
        fetchInquries={fetchInquries}
      />
    </div>
  )
}

export default StaffInquiries
