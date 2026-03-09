const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000';

function buildUrl(path: string, params?: Record<string, unknown>): string {
  const base = `${API_BASE}/api/v1${path}`;
  if (!params) return base;
  const search = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null) search.set(k, String(v));
  });
  const qs = search.toString();
  return qs ? `${base}?${qs}` : base;
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error((err as { detail?: string }).detail ?? res.statusText);
  }
  const text = await res.text();
  return (text ? JSON.parse(text) : {}) as T;
}

export const apiClient = {
  get: async <T>(path: string, params?: Record<string, unknown>): Promise<T> => {
    const res = await fetch(buildUrl(path, params), { credentials: 'include' });
    return handleResponse<T>(res);
  },
  post: async <T>(path: string, data?: unknown): Promise<T> => {
    const res = await fetch(buildUrl(path), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: data ? JSON.stringify(data) : undefined,
    });
    return handleResponse<T>(res);
  },
  put: async <T>(path: string, data?: unknown): Promise<T> => {
    const res = await fetch(buildUrl(path), {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: data ? JSON.stringify(data) : undefined,
    });
    return handleResponse<T>(res);
  },
  delete: async <T>(path: string): Promise<T> => {
    const res = await fetch(buildUrl(path), {
      method: 'DELETE',
      credentials: 'include',
    });
    return handleResponse<T>(res);
  },
  uploadFile: async <T>(
    path: string,
    file: File,
    params?: Record<string, string>
  ): Promise<T> => {
    const formData = new FormData();
    formData.append('file', file);
    if (params) {
      Object.entries(params).forEach(([k, v]) => formData.append(k, v));
    }
    const res = await fetch(buildUrl(path), {
      method: 'POST',
      credentials: 'include',
      body: formData,
    });
    return handleResponse<T>(res);
  },
};

export const api = {
  health: () => apiClient.get<{ status: string; version: string }>('/health'),
};
