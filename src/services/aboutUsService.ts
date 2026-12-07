import api from '../utils/api';

export interface AboutUs {
  id: number;
  history: string;
  slug: string;
  mission: string;
  vision: string;
  coreValues: string[];
  revenueSources: string[];
  reinvestmentAreas: string[];
  created_at: string;
  updated_at: string;
}

export const aboutUsService = {
  getAll: async (): Promise<AboutUs[]> => {
    const response = await api.get<AboutUs[]>('/about-us/');
    return response.data;
  },

  getById: async (id: number): Promise<AboutUs> => {
    const response = await api.get<AboutUs>(`/about-us/${id}/`);
    return response.data;
  },

  create: async (aboutUsData: Partial<AboutUs>): Promise<AboutUs> => {
    const response = await api.post<AboutUs>('/about-us/', aboutUsData);
    return response.data;
  },

  update: async (id: number, aboutUsData: Partial<AboutUs>): Promise<AboutUs> => {
    const response = await api.put<AboutUs>(`/about-us/${id}/`, aboutUsData);
    return response.data;
  },

  partialUpdate: async (id: number, aboutUsData: Partial<AboutUs>): Promise<AboutUs> => {
    const response = await api.patch<AboutUs>(`/about-us/${id}/`, aboutUsData);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/about-us/${id}/`);
  },
};
