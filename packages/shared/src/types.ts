export type ProjectStatus = 'draft' | 'queued' | 'running' | 'ready' | 'failed';
export type ProjectLanguage = 'ta' | 'en' | 'hi';
export type InputMode = 'urls' | 'script' | 'topic' | 'research';

export interface ResearchResult {
  summary: string;
  citations: string[];
}
export type AssetType = 'transcript' | 'script' | 'image' | 'audio' | 'subtitle' | 'video';
export type PipelineStep = 'ingest' | 'script' | 'images' | 'voice' | 'align' | 'compose';
export type JobStatus = 'pending' | 'running' | 'done' | 'failed';

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  user_id: string;
  title: string;
  topic: string | null;
  language: ProjectLanguage;
  duration_seconds: number;
  input_mode: InputMode;
  source_urls: string[] | null;
  user_script: string | null;
  voice_id: string | null;
  status: ProjectStatus;
  current_step: string | null;
  progress_pct: number;
  final_video_path: string | null;
  error: string | null;
  created_at: string;
  updated_at: string;
}

export interface Voice {
  id: string;
  name: string;
  description: string | null;
  preview_url: string | null;
  gender: string | null;
  age: string | null;
  accent: string | null;
  language: string | null;
  use_cases: string[];
  category: string | null;
}

export interface PipelineJob {
  id: string;
  project_id: string;
  step: PipelineStep | string;
  status: JobStatus;
  input: unknown;
  output: unknown;
  error: string | null;
  started_at: string | null;
  finished_at: string | null;
  created_at: string;
}

export interface Asset {
  id: string;
  project_id: string;
  type: AssetType;
  storage_path: string | null;
  content: unknown;
  scene_index: number | null;
  metadata: unknown;
  created_at: string;
}

export interface Scene {
  narration: string;
  visual_prompt: string;
}

export interface ScriptOutput {
  title: string;
  hook: string;
  scenes: Scene[];
  cta: string;
}

export interface ElevenLabsAlignment {
  characters: string[];
  character_start_times_seconds: number[];
  character_end_times_seconds: number[];
}

export interface ProjectWithRelations extends Project {
  jobs: PipelineJob[];
  assets: Asset[];
}
