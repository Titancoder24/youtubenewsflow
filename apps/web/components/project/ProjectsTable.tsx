import { View, Text, Pressable, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import type { Project } from '@newsflow/shared';
import { StatusBadge } from './StatusBadge';

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

const LANG_LABEL: Record<string, string> = { ta: 'Tamil', en: 'English', hi: 'Hindi' };

export function ProjectsTable({ projects }: { projects: Project[] }) {
  const router = useRouter();
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View className="min-w-[720px] w-full">
        <View className="flex-row items-center border-b border-surface-border bg-surface-raised px-4 py-3">
          <Text className="flex-[3] text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
            Title
          </Text>
          <Text className="w-[96px] text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
            Language
          </Text>
          <Text className="w-[96px] text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
            Duration
          </Text>
          <Text className="w-[120px] text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
            Status
          </Text>
          <Text className="w-[120px] text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
            Created
          </Text>
        </View>
        {projects.map((p) => (
          <Pressable
            key={p.id}
            onPress={() => router.push(`/projects/${p.id}`)}
            className="flex-row items-center border-b border-surface-border bg-white px-4 py-3.5 hover:bg-surface-raised"
          >
            <View className="flex-[3]">
              <Text className="text-[14px] font-medium text-ink" numberOfLines={1}>
                {p.title}
              </Text>
              {p.topic ? (
                <Text className="text-[12px] text-ink-muted mt-0.5" numberOfLines={1}>
                  {p.topic}
                </Text>
              ) : null}
            </View>
            <Text className="w-[96px] text-[13px] text-ink">{LANG_LABEL[p.language] ?? p.language}</Text>
            <Text className="w-[96px] text-[13px] text-ink">{p.duration_seconds}s</Text>
            <View className="w-[120px]">
              <StatusBadge status={p.status} />
            </View>
            <Text className="w-[120px] text-[13px] text-ink-muted">{formatDate(p.created_at)}</Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}
