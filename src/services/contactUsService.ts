import api from '../utils/api';

export interface ContactUs {
  id: number;
  address: string;
  phone_number: string;
  email: string;
  facebook_url: string;
  instagram_url: string;
  linkedin_url: string;
}

export const contactUsService = {
  getAll: async (): Promise<ContactUs[]> => {
    const response = await api.get<ContactUs[]>('/contact-us/');
    return response.data;
  },

  getById: async (id: number): Promise<ContactUs> => {
    const response = await api.get<ContactUs>(`/contact-us/${id}/`);
    return response.data;
  },

  create: async (contactData: Partial<ContactUs>): Promise<ContactUs> => {
    const response = await api.post<ContactUs>('/contact-us/', contactData);
    return response.data;
  },

  update: async (id: number, contactData: Partial<ContactUs>): Promise<ContactUs> => {
    const response = await api.put<ContactUs>(`/contact-us/${id}/`, contactData);
    return response.data;
  },

  partialUpdate: async (id: number, contactData: Partial<ContactUs>): Promise<ContactUs> => {
    const response = await api.patch<ContactUs>(`/contact-us/${id}/`, contactData);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/contact-us/${id}/`);
  },
};
