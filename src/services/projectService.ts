import api from '../utils/api';

export interface Project {
  id: number;
  title: string;
  slug: string;
  status: string;
  department: string;
  summary: string;
  objective: string;
  funding_needed_kes: number | null;
  funding_progress_notes: string;
  cover_image_url: string;
  created_at: string;
  updated_at: string;
}

export const projectService = {
  getAll: async (): Promise<Project[]> => {
    const response = await api.get<Project[]>('/projects/');
    return response.data;
  },

  getById: async (id: number): Promise<Project> => {
    const response = await api.get<Project>(`/projects/${id}/`);
    return response.data;
  },

  create: async (projectData: Partial<Project>): Promise<Project> => {
    const response = await api.post<Project>('/projects/', projectData);
    return response.data;
  },

  update: async (id: number, projectData: Partial<Project>): Promise<Project> => {
    const response = await api.put<Project>(`/projects/${id}/`, projectData);
    return response.data;
  },

  partialUpdate: async (id: number, projectData: Partial<Project>): Promise<Project> => {
    const response = await api.patch<Project>(`/projects/${id}/`, projectData);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/projects/${id}/`);
  },
};
