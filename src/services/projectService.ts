import api from '../utils/api';
import type { Project } from './types';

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
