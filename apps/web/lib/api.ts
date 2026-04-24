import { supabase } from './supabase';
import type { Project, ProjectWithRelations, Voice } from '@newsflow/shared';
import type { CreateProjectInput } from '@newsflow/shared';

const BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL ?? 'http://localhost:4000';

async function authHeaders(): Promise<Record<string, string>> {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  if (!token) throw new Error('Not authenticated');
  return {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  };
}

async function parseResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let message = `HTTP ${res.status}`;
    try {
      const body = (await res.json()) as { error?: string; message?: string };
      if (body.message) message = body.message;
      else if (body.error) message = body.error;
    } catch {
      // non-json body
    }
    throw new Error(message);
  }
  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

export const api = {
  async listProjects(): Promise<Project[]> {
    const res = await fetch(`${BASE_URL}/api/projects`, { headers: await authHeaders() });
    return parseResponse<Project[]>(res);
  },

  async getProject(id: string): Promise<ProjectWithRelations> {
    const res = await fetch(`${BASE_URL}/api/projects/${id}`, {
      headers: await authHeaders(),
    });
    return parseResponse<ProjectWithRelations>(res);
  },

  async createProject(input: CreateProjectInput): Promise<Project> {
    const res = await fetch(`${BASE_URL}/api/projects`, {
      method: 'POST',
      headers: await authHeaders(),
      body: JSON.stringify(input),
    });
    return parseResponse<Project>(res);
  },

  async generate(id: string): Promise<void> {
    const res = await fetch(`${BASE_URL}/api/projects/${id}/generate`, {
      method: 'POST',
      headers: await authHeaders(),
    });
    await parseResponse<{ projectId: string }>(res);
  },

  async getDownloadUrl(id: string): Promise<string> {
    const res = await fetch(`${BASE_URL}/api/projects/${id}/download`, {
      headers: await authHeaders(),
    });
    const { url } = await parseResponse<{ url: string }>(res);
    return url;
  },

  async deleteProject(id: string): Promise<void> {
    const res = await fetch(`${BASE_URL}/api/projects/${id}`, {
      method: 'DELETE',
      headers: await authHeaders(),
    });
    await parseResponse<void>(res);
  },

  async listVoices(params: { language?: string; search?: string } = {}): Promise<Voice[]> {
    const qs = new URLSearchParams();
    if (params.language) qs.set('language', params.language);
    if (params.search) qs.set('search', params.search);
    const res = await fetch(`${BASE_URL}/api/voices?${qs.toString()}`, {
      headers: await authHeaders(),
    });
    return parseResponse<Voice[]>(res);
  },
};
