import { View, Text, Pressable } from 'react-native';
import { Search, Zap } from 'lucide-react-native';
import { Input } from './ui/Input';
import { Avatar } from './ui/Avatar';
import { useAuth } from '../lib/auth';

export function TopBar() {
  const { user } = useAuth();
  const name =
    (user?.user_metadata?.full_name as string | undefined) ??
    user?.email?.split('@')[0] ??
    'Account';

  return (
    <View className="h-16 flex-row items-center justify-between border-b border-surface-border bg-white px-6">
      <View className="flex-1 max-w-md">
        <Input
          placeholder="Search projects…"
          leftIcon={<Search size={16} color="#9CA3AF" />}
          editable={false}
        />
      </View>

      <View className="flex-row items-center gap-3">
        <Pressable className="flex-row items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1.5">
          <Zap size={14} color="#FF0033" />
          <Text className="text-[13px] font-semibold text-brand">120 credits</Text>
        </Pressable>
        <Avatar name={name} size={32} />
      </View>
    </View>
  );
}
