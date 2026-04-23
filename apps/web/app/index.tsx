import { Redirect } from 'expo-router';
import { useAuth } from '../lib/auth';
import { View, ActivityIndicator } from 'react-native';

export default function Index() {
  const { session, loading } = useAuth();
  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-surface-raised">
        <ActivityIndicator color="#FF0033" />
      </View>
    );
  }
  return <Redirect href={session ? '/dashboard' : '/login'} />;
}
