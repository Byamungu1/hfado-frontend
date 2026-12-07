import api from '../utils/api';
import type { ContactInquiry } from './types';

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
