import { apiClient } from './client';
import type { Finding, PaginatedResponse } from '@/lib/types';

export const findingsApi = {
  list: (projectId: string, params?: { page?: number; page_size?: number }) => 
    apiClient.get<PaginatedResponse<Finding>>(`/projects/${projectId}/findings`, params),

  get: (id: string) => 
    apiClient.get<Finding>(`/findings/${id}`),

  generate: (projectId: string) => 
    apiClient.post<{ job_id: string }>(`/projects/${projectId}/findings/generate`),

  update: (id: string, data: { title?: string; description?: string }) => 
    apiClient.put<Finding>(`/findings/${id}`, data),

  delete: (id: string) => 
    apiClient.delete<void>(`/findings/${id}`),

  addEvidence: (findingId: string, data: { quote: string; source_id: string; participant_id?: string }) => 
    apiClient.post<void>(`/findings/${findingId}/evidence`, data),
};
