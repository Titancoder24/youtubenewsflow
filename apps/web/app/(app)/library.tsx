import { View, Text, ScrollView } from 'react-native';
import { FolderClosed } from 'lucide-react-native';
import { Card } from '../../components/ui/Card';
import { EmptyState } from '../../components/ui/EmptyState';
import { Skeleton } from '../../components/ui/Skeleton';
import { ProjectsTable } from '../../components/project/ProjectsTable';
import { useProjects } from '../../lib/queries';

export default function Library() {
  const { data: projects, isLoading } = useProjects();
  const readyProjects = (projects ?? []).filter((p) => p.status === 'ready');

  return (
    <ScrollView className="flex-1">
      <View className="mx-auto w-full max-w-[1280px] px-6 md:px-8 py-8 md:py-10 pb-24">
        <View className="mb-6">
          <Text
            className="text-[24px] font-bold text-ink"
            style={{ letterSpacing: -0.3, fontFamily: 'Plus Jakarta Sans, Inter, sans-serif' }}
          >
            Library
          </Text>
          <Text className="text-[14px] text-ink-muted mt-1">
            Every finished video you've created.
          </Text>
        </View>

        <Card variant="flat">
          {isLoading ? (
            <View className="p-6 gap-3">
              <Skeleton className="h-10" />
              <Skeleton className="h-10" />
              <Skeleton className="h-10" />
            </View>
          ) : readyProjects.length === 0 ? (
            <View className="p-6">
              <EmptyState
                icon={<FolderClosed size={20} color="#FF0033" />}
                title="No finished videos yet"
                subtitle="Your completed videos will appear here once a project finishes generating."
              />
            </View>
          ) : (
            <ProjectsTable projects={readyProjects} />
          )}
        </Card>
      </View>
    </ScrollView>
  );
}
