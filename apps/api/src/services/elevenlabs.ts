import type { ElevenLabsAlignment, ProjectLanguage, Voice } from '@newsflow/shared';

// Hand-picked fallback Tamil voice IDs from the ElevenLabs shared voice library
// (Muthu, Chakravarti, Adrishta, Maneesh). Only used when neither a per-project
// voice_id nor an ELEVENLABS_VOICE_ID_* env var is set — keeps the pipeline from
// crashing on first run while still letting users override via the UI.
const DEFAULT_TAMIL_VOICE_ID = '9BWtsMINqrJLrRacOk9x';

const ENV_VOICE_ID_BY_LANG: Record<ProjectLanguage, string | undefined> = {
  ta: process.env.ELEVENLABS_VOICE_ID_TAMIL,
  en: process.env.ELEVENLABS_VOICE_ID_ENGLISH,
  hi: process.env.ELEVENLABS_VOICE_ID_HINDI,
};

const FALLBACK_VOICE_ID_BY_LANG: Record<ProjectLanguage, string | undefined> = {
  ta: DEFAULT_TAMIL_VOICE_ID,
  en: undefined,
  hi: undefined,
};

export function resolveVoiceId(args: {
  projectVoiceId: string | null | undefined;
  language: ProjectLanguage;
}): string {
  const picked =
    args.projectVoiceId ??
    ENV_VOICE_ID_BY_LANG[args.language] ??
    FALLBACK_VOICE_ID_BY_LANG[args.language];
  if (!picked) {
    throw new Error(
      `No ElevenLabs voice id available for language "${args.language}". Either pick a voice in the wizard or set ELEVENLABS_VOICE_ID_* in the environment.`,
    );
  }
  return picked;
}

export async function generateTtsWithAlignment(args: {
  text: string;
  language: ProjectLanguage;
  voiceId?: string | null;
}): Promise<{ audio: Buffer; alignment: ElevenLabsAlignment }> {
  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey) throw new Error('ELEVENLABS_API_KEY is not set');
  const voiceId = resolveVoiceId({
    projectVoiceId: args.voiceId ?? null,
    language: args.language,
  });

  const res = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}/with-timestamps`,
    {
      method: 'POST',
      headers: {
        'xi-api-key': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text: args.text,
        model_id: 'eleven_multilingual_v2',
        language_code: args.language,
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.75,
          style: 0.0,
          use_speaker_boost: true,
        },
        output_format: 'mp3_44100_128',
      }),
    },
  );

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`elevenlabs tts failed: ${res.status} ${err}`);
  }

  const json = (await res.json()) as {
    audio_base64: string;
    alignment: ElevenLabsAlignment;
  };

  return {
    audio: Buffer.from(json.audio_base64, 'base64'),
    alignment: json.alignment,
  };
}

// ElevenLabs returns a big unknown-shaped blob; we narrow to what we need.
interface RawSharedVoice {
  voice_id: string;
  name: string;
  description?: string | null;
  preview_url?: string | null;
  gender?: string | null;
  age?: string | null;
  accent?: string | null;
  language?: string | null;
  use_cases?: string[] | null;
  category?: string | null;
}

export async function listSharedVoices(args: {
  language?: ProjectLanguage | string;
  pageSize?: number;
  search?: string;
}): Promise<Voice[]> {
  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey) throw new Error('ELEVENLABS_API_KEY is not set');

  const params = new URLSearchParams();
  params.set('page_size', String(args.pageSize ?? 50));
  if (args.language) params.set('language', args.language);
  if (args.search) params.set('search', args.search);

  const res = await fetch(
    `https://api.elevenlabs.io/v1/shared-voices?${params.toString()}`,
    { headers: { 'xi-api-key': apiKey } },
  );
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`elevenlabs list voices failed: ${res.status} ${err}`);
  }
  const json = (await res.json()) as { voices?: RawSharedVoice[] };
  const voices = json.voices ?? [];
  return voices.map(
    (v): Voice => ({
      id: v.voice_id,
      name: v.name,
      description: v.description ?? null,
      preview_url: v.preview_url ?? null,
      gender: v.gender ?? null,
      age: v.age ?? null,
      accent: v.accent ?? null,
      language: v.language ?? null,
      use_cases: v.use_cases ?? [],
      category: v.category ?? null,
    }),
  );
}
