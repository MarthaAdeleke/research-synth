import { apiClient } from './client';
import type { Recommendation, PaginatedResponse } from '@/lib/types';

export const recommendationsApi = {
  list: (projectId: string, params?: { page?: number; page_size?: number }) => 
    apiClient.get<PaginatedResponse<Recommendation>>(`/projects/${projectId}/recommendations`, params),

  get: (id: string) => 
    apiClient.get<Recommendation>(`/recommendations/${id}`),

  generate: (projectId: string) => 
    apiClient.post<{ job_id: string }>(`/projects/${projectId}/recommendations/generate`),

  update: (id: string, data: { title?: string; description?: string; priority?: string }) => 
    apiClient.put<Recommendation>(`/recommendations/${id}`, data),

  delete: (id: string) => 
    apiClient.delete<void>(`/recommendations/${id}`),

  prioritize: (id: string, data: { priority: string; impact: string; effort: string }) => 
    apiClient.post<Recommendation>(`/recommendations/${id}/prioritize`, data),
};
