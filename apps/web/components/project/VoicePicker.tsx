import { useRef, useState } from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import { Play, Pause, Check, Loader2, Search } from 'lucide-react-native';
import { MotiView } from 'moti';
import type { Voice } from '@newsflow/shared';
import { Input } from '../ui/Input';
import { Skeleton } from '../ui/Skeleton';
import { useVoices } from '../../lib/queries';

interface Props {
  language: string;
  value: string | null;
  onChange: (voiceId: string, voice: Voice) => void;
}

export function VoicePicker({ language, value, onChange }: Props) {
  const [search, setSearch] = useState('');
  const [playing, setPlaying] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const { data: voices, isLoading, error, refetch } = useVoices(language, search);

  function togglePreview(voice: Voice) {
    if (typeof window === 'undefined') return;
    if (!voice.preview_url) return;
    if (playing === voice.id && audioRef.current) {
      audioRef.current.pause();
      setPlaying(null);
      return;
    }
    if (audioRef.current) audioRef.current.pause();
    const audio = new window.Audio(voice.preview_url);
    audioRef.current = audio;
    audio.onended = () => setPlaying(null);
    audio.play().catch(() => setPlaying(null));
    setPlaying(voice.id);
  }

  return (
    <View>
      <View className="flex-row items-center justify-between mb-2">
        <Text className="text-[13px] font-medium text-ink">Voice</Text>
        <Text className="text-[12px] text-ink-muted">
          {voices?.length ? `${voices.length} voices` : ''}
        </Text>
      </View>
      <Input
        value={search}
        onChangeText={setSearch}
        placeholder="Search voices by name or description…"
        leftIcon={<Search size={14} color="#9CA3AF" />}
        className="mb-3"
      />

      {error ? (
        <View className="rounded-md border border-red-200 bg-red-50 p-3">
          <Text className="text-[13px] text-state-error mb-2">
            {error instanceof Error ? error.message : 'Could not load voices'}
          </Text>
          <Pressable
            onPress={() => refetch()}
            className="self-start rounded-md bg-white border border-surface-border px-3 py-1.5"
          >
            <Text className="text-[12px] font-semibold text-ink">Retry</Text>
          </Pressable>
        </View>
      ) : isLoading ? (
        <View className="gap-2">
          <Skeleton className="h-14 rounded-md" />
          <Skeleton className="h-14 rounded-md" />
          <Skeleton className="h-14 rounded-md" />
        </View>
      ) : voices && voices.length === 0 ? (
        <View className="rounded-md border border-dashed border-surface-border bg-surface p-4">
          <Text className="text-[13px] text-ink-muted">
            No voices found for this language yet. We'll use a sensible default; you can change
            this later.
          </Text>
        </View>
      ) : (
        <ScrollView
          style={{ maxHeight: 320 }}
          className="rounded-md border border-surface-border bg-white"
          showsVerticalScrollIndicator
        >
          {voices?.map((voice) => {
            const selected = voice.id === value;
            const isPlaying = playing === voice.id;
            return (
              <Pressable
                key={voice.id}
                onPress={() => onChange(voice.id, voice)}
                className={`flex-row items-center gap-3 px-3 py-3 border-b border-surface-border ${
                  selected ? 'bg-brand-soft' : 'hover:bg-surface-sunken'
                }`}
              >
                <Pressable
                  onPress={(e) => {
                    e.stopPropagation?.();
                    togglePreview(voice);
                  }}
                  disabled={!voice.preview_url}
                  className={`h-9 w-9 items-center justify-center rounded-full ${
                    voice.preview_url
                      ? 'bg-ink'
                      : 'bg-surface-sunken border border-surface-border'
                  }`}
                >
                  {isPlaying ? (
                    <MotiView
                      from={{ scale: 0.9 }}
                      animate={{ scale: 1.1 }}
                      transition={{ type: 'timing', duration: 600, loop: true, repeatReverse: true }}
                    >
                      <Pause size={14} color="#fff" />
                    </MotiView>
                  ) : voice.preview_url ? (
                    <Play size={14} color="#fff" />
                  ) : (
                    <Loader2 size={14} color="#9CA3AF" />
                  )}
                </Pressable>

                <View className="flex-1">
                  <View className="flex-row items-center gap-2">
                    <Text className="text-[14px] font-semibold text-ink">{voice.name}</Text>
                    {voice.gender ? (
                      <Text className="text-[11px] uppercase tracking-wider text-ink-muted">
                        {voice.gender}
                      </Text>
                    ) : null}
                    {voice.accent ? (
                      <Text className="text-[11px] text-ink-muted">· {voice.accent}</Text>
                    ) : null}
                  </View>
                  {voice.description ? (
                    <Text className="text-[12px] text-ink-muted mt-0.5" numberOfLines={2}>
                      {voice.description}
                    </Text>
                  ) : null}
                </View>

                {selected ? (
                  <View className="h-6 w-6 items-center justify-center rounded-full bg-brand">
                    <Check size={14} color="#fff" />
                  </View>
                ) : null}
              </Pressable>
            );
          })}
        </ScrollView>
      )}
    </View>
  );
}
