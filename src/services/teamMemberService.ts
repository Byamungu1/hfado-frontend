import api from '../utils/api';

export interface TeamMember {
  id: number;
  name: string;
  slug: string;
  role: string;
  department_id: number;
  bio: string;
  profile_image_url: string;
  created_at: string;
  updated_at: string;
}

export const teamMemberService = {
  getAll: async (): Promise<TeamMember[]> => {
    const response = await api.get<TeamMember[]>('/team-members/');
    return response.data;
  },

  getById: async (id: number): Promise<TeamMember> => {
    const response = await api.get<TeamMember>(`/team-members/${id}/`);
    return response.data;
  },

  create: async (memberData: Partial<TeamMember>): Promise<TeamMember> => {
    const response = await api.post<TeamMember>('/team-members/', memberData);
    return response.data;
  },

  update: async (id: number, memberData: Partial<TeamMember>): Promise<TeamMember> => {
    const response = await api.put<TeamMember>(`/team-members/${id}/`, memberData);
    return response.data;
  },

  partialUpdate: async (id: number, memberData: Partial<TeamMember>): Promise<TeamMember> => {
    const response = await api.patch<TeamMember>(`/team-members/${id}/`, memberData);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/team-members/${id}/`);
  },
};
