import { useState } from 'react'
import Header from '../components/common/Header'
import SocialMedia from '../components/common/SocialMedia'
import socialMedia from '../components/common/SocialMedia'
import { contactInquiryService } from '../services'
import type { ContactInquiry } from '../interface/types'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    inquiryType: 'general',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const inquiryData: Partial<ContactInquiry> = {
        sender_name: formData.name,
        sender_contact: formData.phone,
        organization: formData.company || null,
        inquiry_type: formData.inquiryType === 'bulk-order' ? 'bulk_order' :
                      formData.inquiryType === 'partnership' ? 'Partnership' :
                      formData.inquiryType === 'training' ? 'training_request' : 'general_inquiry',
        message: formData.message,
        project_id: null
      }

      await contactInquiryService.create(inquiryData)
      alert('Thank you for your inquiry! We will get back to you shortly.')
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        inquiryType: 'general',
        message: ''
      })
    } catch (error) {
      console.error('Error submitting inquiry:', error)
      alert('There was an error submitting your inquiry. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
    
      <Header title="Contact Us" desc="Get in touch with HFADO for partnerships, orders, or general inquiries" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Details */}
        <div className="space-y-6">
          <div className="bg-soil-100 rounded-xl shadow-md border border-soil-200 p-6">
            <p className="text-2xl font-bold font-serif text-soil-900 mb-6">Contact Information</p>

            {/* Address */}
            <div className="flex gap-3 mt-3 items-start mb-4">
            
                {socialMedia.location()}
              
              <div>
                <p className="font-semibold text-soil-900 mb-1">Address</p>
                <p className="text-soil-700">Kakuma 3, Zone 1, Block 10</p>
                <p className="text-soil-700">Kakuma, Kenya</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex gap-3 items-start mb-6">
            
              {socialMedia.email()}
              
              <div>
                <p className="font-semibold text-soil-900 mb-1">Email</p>
                <a
                  href="mailto:fisheriesharvest@gmail.com"
                  className="text-aqua-600 hover:text-aqua-700 font-medium"
                >
                  fisheriesharvest@gmail.com
                </a>
              </div>
            </div>

            {/* Phone Numbers */}
            <div className="flex gap-3 items-start mb-6">
              
                {socialMedia.phone()}
              
              <div>
                <p className="font-semibold text-soil-900 mb-1">Phone</p>
                <a
                  href="tel:0795488963"
                  className="block text-soil-700 hover:text-leaf-600 mb-1"
                >
                  0795488963
                </a>
                <a
                  href="tel:+254707689600"
                  className="block text-soil-700 hover:text-leaf-600"
                >
                  +254 707 689600
                </a>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex gap-3 items-start">
              
                <svg
                  className="w-6 h-6 text-soil-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z"
                  />
                </svg>
              
              <div>
                
                <div className='flex flex-row gap-3'>
                 {SocialMedia.instagram()}
                 {socialMedia.facebook()}
                 {socialMedia.linkedin()}
                 </div>
              </div>
            </div>
          </div>

          {/* Partnership Info */}
          <div className="bg-gradient-to-r from-leaf-600 to-leaf-500 rounded-xl shadow-md p-6 text-white">
            <p className="text-2xl font-bold mb-4">Partnership Opportunities</p>
            <p className="mb-4 opacity-95">
              We welcome partnerships with donors, NGOs, and organizations who share our vision of sustainable agriculture and community empowerment.
            </p>
            <ul className="space-y-2 opacity-90">
              <li className="flex items-start">
                <span className="mr-2">✓</span>
                <span>Project funding and grants</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">✓</span>
                <span>Material and equipment donations</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">✓</span>
                <span>Technical expertise and training</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">✓</span>
                <span>Market access and distribution partnerships</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Inquiry Form */}
        <div className="bg-white rounded-xl shadow-md border border-soil-200 p-6">
          <p className="text-2xl font-bold text-soil-900 mb-6">Send Us a Message</p>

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
                Phone Number *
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
                Company / Organization (Optional)
              </label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none"
                placeholder="Enter your company or organization name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-soil-700 mb-2">
                Inquiry Type *
              </label>
              <div className="space-y-2">
                <label className="flex items-center p-3 border border-soil-200 rounded-lg cursor-pointer hover:bg-soil-50 transition-colors">
                  <input
                    type="radio"
                    name="inquiryType"
                    value="bulk-order"
                    checked={formData.inquiryType === 'bulk-order'}
                    onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                    className="mr-3 text-leaf-600 focus:ring-leaf-500"
                  />
                  <span className="text-soil-700">Produce Bulk Order</span>
                </label>
                <label className="flex items-center p-3 border border-soil-200 rounded-lg cursor-pointer hover:bg-soil-50 transition-colors">
                  <input
                    type="radio"
                    name="inquiryType"
                    value="partnership"
                    checked={formData.inquiryType === 'partnership'}
                    onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                    className="mr-3 text-leaf-600 focus:ring-leaf-500"
                  />
                  <span className="text-soil-700">Donor/NGO Partnership</span>
                </label>
                <label className="flex items-center p-3 border border-soil-200 rounded-lg cursor-pointer hover:bg-soil-50 transition-colors">
                  <input
                    type="radio"
                    name="inquiryType"
                    value="training"
                    checked={formData.inquiryType === 'training'}
                    onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                    className="mr-3 text-leaf-600 focus:ring-leaf-500"
                  />
                  <span className="text-soil-700">Training Inquiry</span>
                </label>
                <label className="flex items-center p-3 border border-soil-200 rounded-lg cursor-pointer hover:bg-soil-50 transition-colors">
                  <input
                    type="radio"
                    name="inquiryType"
                    value="general"
                    checked={formData.inquiryType === 'general'}
                    onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                    className="mr-3 text-leaf-600 focus:ring-leaf-500"
                  />
                  <span className="text-soil-700">General Question</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-soil-700 mb-1">
                Message *
              </label>
              <textarea
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none resize-none"
                rows="5"
                placeholder="Please provide details about your inquiry"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-lg font-semibold bg-leaf-600 text-white hover:bg-leaf-700 transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Contact
