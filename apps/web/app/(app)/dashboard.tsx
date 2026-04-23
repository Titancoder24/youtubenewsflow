import { View, Text, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { FileVideo, Clock, Sparkles, Zap, Plus } from 'lucide-react-native';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { EmptyState } from '../../components/ui/EmptyState';
import { SkeletonText, Skeleton } from '../../components/ui/Skeleton';
import { StatCard } from '../../components/dashboard/StatCard';
import { ProjectsTable } from '../../components/project/ProjectsTable';
import { useProjects } from '../../lib/queries';
import { useAuth } from '../../lib/auth';

export default function Dashboard() {
  const router = useRouter();
  const { user } = useAuth();
  const { data: projects, isLoading } = useProjects();

  const firstName =
    ((user?.user_metadata?.full_name as string | undefined) ?? user?.email ?? '').split(' ')[0] ??
    '';

  const ready = (projects ?? []).filter((p) => p.status === 'ready');
  const total = projects?.length ?? 0;

  return (
    <ScrollView className="flex-1">
      <View className="mx-auto w-full max-w-[1280px] px-6 md:px-8 py-8 md:py-10 pb-24">
        <View className="flex-row flex-wrap items-end justify-between mb-8 gap-4">
          <View>
            <Text
              className="text-[28px] font-bold text-ink"
              style={{ letterSpacing: -0.4, fontFamily: 'Plus Jakarta Sans, Inter, sans-serif' }}
            >
              Welcome back{firstName ? `, ${firstName}` : ''}
            </Text>
            <Text className="text-[15px] text-ink-muted mt-1">
              Turn any source into a finished Tamil news Short in minutes.
            </Text>
          </View>
          <Button
            onPress={() => router.push('/projects/new')}
            leftIcon={<Plus size={16} color="#fff" />}
            size="lg"
          >
            Create new project
          </Button>
        </View>

        <View className="flex-row flex-wrap gap-4 mb-8">
          <StatCard
            icon={<FileVideo size={18} color="#FF0033" />}
            label="Total projects"
            value={total}
          />
          <StatCard
            icon={<Sparkles size={18} color="#FF0033" />}
            label="Videos this month"
            value={ready.length}
          />
          <StatCard
            icon={<Clock size={18} color="#FF0033" />}
            label="Minutes of voiceover"
            value={Math.round(ready.reduce((sum, p) => sum + p.duration_seconds, 0) / 60)}
          />
          <StatCard
            icon={<Zap size={18} color="#FF0033" />}
            label="Credits remaining"
            value={120}
            helper="Top-ups coming soon"
          />
        </View>

        <Card variant="flat">
          <Card.Header>
            <Text className="text-[16px] font-semibold text-ink">Recent projects</Text>
          </Card.Header>
          {isLoading ? (
            <View className="px-6 py-6 gap-3">
              <Skeleton className="h-10" />
              <Skeleton className="h-10" />
              <Skeleton className="h-10" />
            </View>
          ) : total === 0 ? (
            <View className="px-6 py-6">
              <EmptyState
                icon={<Sparkles size={20} color="#FF0033" />}
                title="No projects yet"
                subtitle="Start from YouTube URLs, paste your own script, or just a topic — we'll do the rest."
                action={
                  <Button onPress={() => router.push('/projects/new')}>
                    Create your first project
                  </Button>
                }
              />
            </View>
          ) : (
            <ProjectsTable projects={projects!} />
          )}
        </Card>
      </View>
    </ScrollView>
  );
}
