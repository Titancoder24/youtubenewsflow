import { View, Text } from 'react-native';
import { useEffect, useState } from 'react';
import { Download, Youtube, Loader2 } from 'lucide-react-native';
import { MotiView } from 'moti';
import { Button } from '../ui/Button';
import { ProgressBar } from '../ui/ProgressBar';
import { Skeleton } from '../ui/Skeleton';
import { toast } from '../ui/Toast';
import type { Project } from '@newsflow/shared';
import { supabase } from '../../lib/supabase';
import { api } from '../../lib/api';

interface Props {
  project: Project;
}

export function VideoPreview({ project }: Props) {
  const [signedUrl, setSignedUrl] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      if (!project.final_video_path) return;
      const { data } = await supabase.storage
        .from('project-assets')
        .createSignedUrl(project.final_video_path, 60 * 60);
      if (cancelled) return;
      setSignedUrl(data?.signedUrl ?? null);
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [project.final_video_path]);

  async function handleDownload() {
    try {
      const url = await api.getDownloadUrl(project.id);
      if (typeof window !== 'undefined') {
        window.open(url, '_blank', 'noopener');
      }
    } catch (e) {
      toast.error('Could not download', e instanceof Error ? e.message : undefined);
    }
  }

  const ready = project.status === 'ready' && signedUrl;
  const failed = project.status === 'failed';

  return (
    <View className="gap-4">
      <View
        className="w-full overflow-hidden rounded-xl bg-[#0A0A0A] items-center justify-center"
        style={{ aspectRatio: 9 / 16, maxWidth: 420, alignSelf: 'center' }}
      >
        {ready && signedUrl ? (
          // Use an HTMLVideoElement on web via react-native-web's DOM fallthrough.
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          <video
            src={signedUrl}
            controls
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            // @ts-expect-error — web-only attribute
            playsInline
          />
        ) : failed ? (
          <View className="px-6 items-center">
            <Text className="text-white font-semibold text-center mb-2">Something went wrong</Text>
            <Text className="text-white/70 text-[13px] text-center">
              {project.error ?? 'The pipeline failed. Try again.'}
            </Text>
          </View>
        ) : (
          <View className="items-center gap-3 p-6">
            <Skeleton className="h-[80%] w-[80%] rounded-lg" />
            <View className="items-center absolute inset-0 justify-center">
              <MotiView
                from={{ rotate: '0deg' }}
                animate={{ rotate: '360deg' }}
                transition={{ type: 'timing', duration: 1200, loop: true, repeatReverse: false }}
              >
                <Loader2 size={28} color="#FF0033" />
              </MotiView>
              <Text className="mt-3 text-white text-[13px]">
                {project.current_step ? `${project.current_step}…` : 'Starting up…'}
              </Text>
            </View>
          </View>
        )}
      </View>

      {project.status !== 'ready' && project.status !== 'failed' ? (
        <View className="gap-2">
          <View className="flex-row justify-between">
            <Text className="text-[12px] font-medium text-ink">Generation progress</Text>
            <Text className="text-[12px] text-ink-muted">{project.progress_pct}%</Text>
          </View>
          <ProgressBar value={project.progress_pct} />
        </View>
      ) : null}

      <View className="flex-row gap-3 justify-center flex-wrap">
        <Button
          onPress={handleDownload}
          disabled={!ready}
          leftIcon={<Download size={16} color={ready ? '#fff' : '#9CA3AF'} />}
        >
          Download MP4
        </Button>
        <Button
          variant="secondary"
          disabled
          leftIcon={<Youtube size={16} color="#9CA3AF" />}
        >
          Publish to YouTube (coming soon)
        </Button>
      </View>
    </View>
  );
}
