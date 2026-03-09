import { apiClient } from './client';
import type { ResearchSource, PaginatedResponse } from '@/lib/types';

export const sourcesApi = {
  list: (projectId: string, params?: { page?: number; page_size?: number }) => 
    apiClient.get<PaginatedResponse<ResearchSource>>(`/projects/${projectId}/sources`, params),

  get: (id: string) => 
    apiClient.get<ResearchSource>(`/sources/${id}`),

  upload: (projectId: string, file: File, sourceType: string) => 
    apiClient.uploadFile<ResearchSource>(`/sources/upload`, file, { 
      project_id: projectId, 
      source_type: sourceType 
    }),

  uploadBatch: (projectId: string, files: File[], sourceType: string) => {
    const formData = new FormData();
    files.forEach(file => formData.append('files', file));
    formData.append('project_id', projectId);
    formData.append('source_type', sourceType);
    
    return apiClient.uploadFile<ResearchSource[]>(`/sources/upload/batch`, files[0], { 
      project_id: projectId, 
      source_type: sourceType 
    });
  },

  delete: (id: string) => 
    apiClient.delete<void>(`/sources/${id}`),

  reprocess: (id: string) => 
    apiClient.post<{ job_id: string }>(`/sources/${id}/reprocess`),
};
