import api from '../utils/api';
import type { Project } from '../interface/types';

export const projectService = {
  getAll: async (): Promise<Project[]> => {
    const response = await api.get<Project[]>('/projects/');
    return response.data;
  },

  getById: async (id: string | null): Promise<Project> => {
    const response = await api.get<Project>(`/projects/${id}/`);
    return response.data;
  },

  create: async (projectData: Partial<Project> | FormData): Promise<Project> => {
    const isFormData = projectData instanceof FormData;
    const response = await api.post<Project>('/projects/create/', projectData, {
      headers: isFormData ? { 'Content-Type': 'multipart/form-data' } : undefined,
    });
    return response.data;
  },

  update: async (projectData: Partial<Project>, id: string): Promise<Project> => {
    const response = await api.put<Project>(`/projects/${id}/update/`, projectData);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/projects/${id}/delete/`);
  },
};
