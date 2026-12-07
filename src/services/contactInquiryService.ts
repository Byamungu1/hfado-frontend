import api from '../utils/api';

export interface ContactInquiry {
  id: number;
  sender_name: string;
  sender_contact: string;
  organization: string | null;
  inquiry_type: string;
  project_id: number | null;
  message: string;
  is_resolved: boolean;
  created_at: string;
}

export const contactInquiryService = {
  getAll: async (): Promise<ContactInquiry[]> => {
    const response = await api.get<ContactInquiry[]>('/contact-inquiries/');
    return response.data;
  },

  getById: async (id: number): Promise<ContactInquiry> => {
    const response = await api.get<ContactInquiry>(`/contact-inquiries/${id}/`);
    return response.data;
  },

  create: async (inquiryData: Partial<ContactInquiry>): Promise<ContactInquiry> => {
    const response = await api.post<ContactInquiry>('/contact-inquiries/', inquiryData);
    return response.data;
  },

  update: async (id: number, inquiryData: Partial<ContactInquiry>): Promise<ContactInquiry> => {
    const response = await api.put<ContactInquiry>(`/contact-inquiries/${id}/`, inquiryData);
    return response.data;
  },

  partialUpdate: async (id: number, inquiryData: Partial<ContactInquiry>): Promise<ContactInquiry> => {
    const response = await api.patch<ContactInquiry>(`/contact-inquiries/${id}/`, inquiryData);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/contact-inquiries/${id}/`);
  },
};
