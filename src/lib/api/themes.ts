import { apiClient } from './client';
import type { Theme, PaginatedResponse } from '@/lib/types';

export const themesApi = {
  list: (projectId: string, params?: { page?: number; page_size?: number }) => 
    apiClient.get<PaginatedResponse<Theme>>(`/projects/${projectId}/themes`, params),

  get: (id: string) => 
    apiClient.get<Theme>(`/themes/${id}`),

  generate: (projectId: string) => 
    apiClient.post<{ job_id: string }>(`/projects/${projectId}/themes/generate`),

  update: (id: string, data: { name?: string; description?: string }) => 
    apiClient.put<Theme>(`/themes/${id}`, data),

  delete: (id: string) => 
    apiClient.delete<void>(`/themes/${id}`),

  merge: (themeIds: string[], name: string) => 
    apiClient.post<Theme>('/themes/merge', { theme_ids: themeIds, name }),

  split: (themeId: string) => 
    apiClient.post<{ job_id: string }>(`/themes/${themeId}/split`),
};
