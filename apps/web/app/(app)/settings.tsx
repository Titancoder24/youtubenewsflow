import { View, Text, ScrollView } from 'react-native';
import { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Tabs } from '../../components/ui/Tabs';
import { toast } from '../../components/ui/Toast';
import { useAuth } from '../../lib/auth';
import { supabase } from '../../lib/supabase';

export default function Settings() {
  const { user, signOut } = useAuth();
  const [tab, setTab] = useState('profile');

  const fullName = (user?.user_metadata?.full_name as string | undefined) ?? '';
  const phone = (user?.user_metadata?.phone as string | undefined) ?? '';

  const [newPassword, setNewPassword] = useState('');
  const [updatingPw, setUpdatingPw] = useState(false);

  async function handlePasswordUpdate() {
    if (newPassword.length < 8) {
      toast.error('Password must be at least 8 characters');
      return;
    }
    setUpdatingPw(true);
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    setUpdatingPw(false);
    if (error) {
      toast.error('Could not update password', error.message);
      return;
    }
    setNewPassword('');
    toast.success('Password updated');
  }

  return (
    <ScrollView className="flex-1">
      <View className="mx-auto w-full max-w-3xl px-6 md:px-8 py-8 md:py-10 pb-24">
        <View className="mb-6">
          <Text
            className="text-[24px] font-bold text-ink"
            style={{ letterSpacing: -0.3, fontFamily: 'Plus Jakarta Sans, Inter, sans-serif' }}
          >
            Settings
          </Text>
        </View>

        <Tabs
          value={tab}
          onChange={setTab}
          items={[
            { value: 'profile', label: 'Profile' },
            { value: 'account', label: 'Account' },
          ]}
          className="mb-6"
        />

        {tab === 'profile' ? (
          <Card>
            <Card.Body className="gap-4">
              <Input label="Full name" value={fullName} editable={false} />
              <Input label="Email" value={user?.email ?? ''} editable={false} />
              <Input label="Phone" value={phone || '—'} editable={false} />
              <Text className="text-[12px] text-ink-muted">
                Profile editing will arrive in a future update.
              </Text>
            </Card.Body>
          </Card>
        ) : (
          <View className="gap-4">
            <Card>
              <Card.Header>
                <Text className="text-[15px] font-semibold text-ink">Change password</Text>
              </Card.Header>
              <Card.Body className="gap-4">
                <Input
                  label="New password"
                  secureTextEntry
                  value={newPassword}
                  onChangeText={setNewPassword}
                  placeholder="At least 8 characters"
                />
                <View className="flex-row">
                  <Button onPress={handlePasswordUpdate} loading={updatingPw}>
                    Update password
                  </Button>
                </View>
              </Card.Body>
            </Card>

            <Card>
              <Card.Header>
                <Text className="text-[15px] font-semibold text-ink">Session</Text>
              </Card.Header>
              <Card.Body>
                <View className="flex-row">
                  <Button variant="secondary" onPress={() => signOut()}>
                    Sign out
                  </Button>
                </View>
              </Card.Body>
            </Card>
          </View>
        )}
      </View>
    </ScrollView>
  );
}
