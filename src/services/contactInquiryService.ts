import api from '../utils/api';
import type { ContactInquiry } from '../interface/types';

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
    const response = await api.post<ContactInquiry>('/contact-inquiries/create/', inquiryData);
    return response.data;
  },

  update: async (id: number, inquiryData: Partial<ContactInquiry>): Promise<ContactInquiry> => {
    const response = await api.put<ContactInquiry>(`/contact-inquiries/${id}/update/`, inquiryData);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/contact-inquiries/${id}/delete/`);
  },
};
