import { View, Text } from 'react-native';
import type { ReactNode } from 'react';

interface StatCardProps {
  icon: ReactNode;
  label: string;
  value: string | number;
  helper?: string;
}

export function StatCard({ icon, label, value, helper }: StatCardProps) {
  return (
    <View className="flex-1 rounded-xl border border-surface-border bg-white p-6 shadow-soft min-w-[200px]">
      <View className="mb-3 h-9 w-9 items-center justify-center rounded-lg bg-brand-soft">
        {icon}
      </View>
      <Text className="text-[12px] font-medium uppercase tracking-wider text-ink-muted">
        {label}
      </Text>
      <Text
        className="mt-1 text-[26px] font-bold text-ink"
        style={{ fontVariant: ['tabular-nums'] }}
      >
        {value}
      </Text>
      {helper ? <Text className="mt-1 text-[12px] text-ink-muted">{helper}</Text> : null}
    </View>
  );
}
