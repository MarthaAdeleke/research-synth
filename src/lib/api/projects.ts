import { apiClient } from './client';
import type { Project, ProjectMember, PaginatedResponse } from '@/lib/types';

export const projectsApi = {
  list: (params?: { page?: number; page_size?: number }) => 
    apiClient.get<PaginatedResponse<Project>>('/projects', params),

  get: (id: string) => 
    apiClient.get<Project>(`/projects/${id}`),

  create: (data: { name: string; description?: string }) => 
    apiClient.post<Project>('/projects', data),

  update: (id: string, data: { name?: string; description?: string }) => 
    apiClient.put<Project>(`/projects/${id}`, data),

  delete: (id: string) => 
    apiClient.delete<void>(`/projects/${id}`),

  addMember: (projectId: string, email: string, role: 'editor' | 'viewer') => 
    apiClient.post<ProjectMember>(`/projects/${projectId}/members`, { email, role }),

  removeMember: (projectId: string, userId: string) => 
    apiClient.delete<void>(`/projects/${projectId}/members/${userId}`),
};
