export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  page_size: number;
}

export interface ProjectMember {
  id: string;
  email: string;
  role: 'owner' | 'editor' | 'viewer';
}

export interface Project {
  id: string;
  name: string;
  description?: string | null;
  owner_id: string;
  created_at: string;
  updated_at: string;
}

export interface ResearchSource {
  id: string;
  project_id: string;
  name: string;
  source_type: 'transcript' | 'survey' | 'notes' | 'report';
  file_url: string;
  file_format: string;
  record_count?: number | null;
  processed_at?: string | null;
  created_at: string;
}

export interface Theme {
  id: string;
  project_id: string;
  name: string;
  description?: string | null;
  evidence_count: number;
  sentiment: 'positive' | 'negative' | 'neutral';
  created_at: string;
}

export interface Finding {
  id: string;
  project_id: string;
  title: string;
  description: string;
  frequency?: string | null;
  severity: 'critical' | 'high' | 'medium' | 'low';
  confidence?: number | null;
  themes?: Theme[];
  evidence?: { source_id: string; quote: string; participant_id?: string }[];
  created_at: string;
}

export interface Recommendation {
  id: string;
  project_id: string;
  title: string;
  description: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  impact: 'high' | 'medium' | 'low';
  effort: 'high' | 'medium' | 'low';
  category: string;
  rationale?: string | null;
  linked_findings?: Finding[];
  created_at: string;
}
