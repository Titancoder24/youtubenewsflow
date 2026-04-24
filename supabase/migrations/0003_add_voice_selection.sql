-- Per-project ElevenLabs voice selection. Nullable so existing rows fall back
-- to the language-level default env var (ELEVENLABS_VOICE_ID_TAMIL, etc).
alter table public.projects
  add column if not exists voice_id text;
