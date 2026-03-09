export interface User {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  owner_id: string;
  created_at: string;
  updated_at: string;
}

export interface ProjectMember {
  project_id: string;
  user_id: string;
  role: 'owner' | 'editor' | 'viewer';
  joined_at: string;
  user?: User;
}

export type SourceType = 'transcript' | 'survey' | 'notes' | 'report';
export type SourceFormat = 'csv' | 'json' | 'txt' | 'pdf' | 'docx';

export interface ResearchSource {
  id: string;
  project_id: string;
  name: string;
  source_type: SourceType;
  file_url: string;
  file_format: SourceFormat;
  record_count?: number;
  processed_at?: string;
  created_at: string;
}

export interface Theme {
  id: string;
  project_id: string;
  name: string;
  description?: string;
  evidence_count: number;
  sentiment: 'positive' | 'negative' | 'neutral';
  embedding_id?: string;
  created_at: string;
}

export interface ThemeMapping {
  id: string;
  theme_id: string;
  source_id: string;
  chunk_text: string;
  chunk_index: number;
  confidence?: number;
  created_at: string;
}

export type Severity = 'critical' | 'high' | 'medium' | 'low';

export interface Finding {
  id: string;
  project_id: string;
  title: string;
  description: string;
  frequency?: string;
  severity: Severity;
  confidence?: number;
  themes?: Theme[];
  evidence?: FindingEvidence[];
  created_at: string;
}

export interface FindingEvidence {
  id: string;
  finding_id: string;
  source_id: string;
  quote: string;
  participant_id?: string;
  created_at: string;
}

export type Priority = 'critical' | 'high' | 'medium' | 'low';
export type Impact = 'high' | 'medium' | 'low';
export type Effort = 'high' | 'medium' | 'low';
export type RecommendationCategory = 'feature' | 'improvement' | 'content' | 'accessibility' | 'performance' | 'bug';

export interface Recommendation {
  id: string;
  project_id: string;
  title: string;
  description: string;
  priority: Priority;
  impact: Impact;
  effort: Effort;
  category: RecommendationCategory;
  rationale?: string;
  linked_findings?: Finding[];
  created_at: string;
}

export type JobType = 'theme' | 'finding' | 'recommendation' | 'export';
export type JobStatus = 'queued' | 'processing' | 'completed' | 'failed';

export interface ProcessingJob {
  id: string;
  project_id: string;
  job_type: JobType;
  status: JobStatus;
  progress: number;
  error_message?: string;
  started_at?: string;
  completed_at?: string;
  created_at: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
}

export interface ApiError {
  message: string;
  code?: string;
  details?: Record<string, unknown>;
}
