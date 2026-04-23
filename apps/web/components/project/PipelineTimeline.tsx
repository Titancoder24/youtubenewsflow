import { View, Text } from 'react-native';
import type { PipelineJob } from '@newsflow/shared';
import { Check, Loader2, Circle, XCircle } from 'lucide-react-native';
import { MotiView } from 'moti';

const STEPS: { id: string; label: string; description: string }[] = [
  { id: 'ingest', label: 'Ingesting source', description: 'Fetching input / transcripts' },
  { id: 'script', label: 'Writing script', description: 'Gemini 3 Flash' },
  { id: 'images', label: 'Generating visuals', description: 'Nano Banana 2 · 9:16' },
  { id: 'voice', label: 'Narrating', description: 'ElevenLabs Tamil voice' },
  { id: 'align', label: 'Aligning subtitles', description: 'Character-level timing' },
  { id: 'compose', label: 'Composing video', description: 'FFmpeg · 1080×1920' },
];

interface Props {
  jobs: PipelineJob[];
  currentStep: string | null;
  status: string;
}

export function PipelineTimeline({ jobs, currentStep, status }: Props) {
  function resolveStatus(stepId: string): 'pending' | 'running' | 'done' | 'failed' {
    const job = jobs.find((j) => j.step === stepId);
    if (job) {
      if (job.status === 'done') return 'done';
      if (job.status === 'failed') return 'failed';
      return 'running';
    }
    if (currentStep === stepId && status === 'running') return 'running';
    return 'pending';
  }

  return (
    <View className="gap-4">
      {STEPS.map((step, idx) => {
        const state = resolveStatus(step.id);
        return (
          <View key={step.id} className="flex-row items-start gap-3">
            <View className="items-center">
              <StatusIcon state={state} />
              {idx < STEPS.length - 1 ? (
                <View
                  className={`w-0.5 flex-1 ${state === 'done' ? 'bg-state-success' : 'bg-surface-border'}`}
                  style={{ minHeight: 24 }}
                />
              ) : null}
            </View>
            <View className="flex-1 pb-4">
              <Text
                className={`text-[14px] font-medium ${
                  state === 'pending' ? 'text-ink-subtle' : 'text-ink'
                }`}
              >
                {step.label}
              </Text>
              <Text className="text-[12px] text-ink-muted mt-0.5">{step.description}</Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}

function StatusIcon({ state }: { state: 'pending' | 'running' | 'done' | 'failed' }) {
  if (state === 'done')
    return (
      <View className="h-6 w-6 items-center justify-center rounded-full bg-state-success">
        <Check size={14} color="#fff" />
      </View>
    );
  if (state === 'failed')
    return (
      <View className="h-6 w-6 items-center justify-center rounded-full bg-state-error">
        <XCircle size={14} color="#fff" />
      </View>
    );
  if (state === 'running')
    return (
      <View className="h-6 w-6 items-center justify-center rounded-full bg-brand-soft">
        <MotiView
          from={{ rotate: '0deg' }}
          animate={{ rotate: '360deg' }}
          transition={{ type: 'timing', duration: 900, loop: true, repeatReverse: false }}
        >
          <Loader2 size={14} color="#FF0033" />
        </MotiView>
      </View>
    );
  return (
    <View className="h-6 w-6 items-center justify-center rounded-full border border-surface-border bg-white">
      <Circle size={8} color="#D1D5DB" />
    </View>
  );
}
