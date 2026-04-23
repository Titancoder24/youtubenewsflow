import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { CreateProjectInput } from '@newsflow/shared';
import { api } from './api';

export const qk = {
  projects: ['projects'] as const,
  project: (id: string) => ['projects', id] as const,
};

export function useProjects() {
  return useQuery({
    queryKey: qk.projects,
    queryFn: api.listProjects,
  });
}

export function useProject(id: string | undefined, opts: { enabled?: boolean } = {}) {
  return useQuery({
    queryKey: id ? qk.project(id) : ['projects', 'none'],
    queryFn: () => api.getProject(id as string),
    enabled: !!id && (opts.enabled ?? true),
    refetchInterval: 4000,
  });
}

export function useCreateProject() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateProjectInput) => api.createProject(input),
    onSuccess() {
      qc.invalidateQueries({ queryKey: qk.projects });
    },
  });
}

export function useGenerateProject() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.generate(id),
    onSuccess(_data, id) {
      qc.invalidateQueries({ queryKey: qk.project(id) });
    },
  });
}

export function useDeleteProject() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.deleteProject(id),
    onSuccess() {
      qc.invalidateQueries({ queryKey: qk.projects });
    },
  });
}
