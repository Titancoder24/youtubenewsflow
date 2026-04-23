import { View, Text } from 'react-native';
import type { ReactNode } from 'react';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  subtitle?: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ icon, title, subtitle, action, className = '' }: EmptyStateProps) {
  return (
    <View
      className={`items-center justify-center rounded-xl border border-dashed border-surface-border bg-surface py-14 px-8 ${className}`}
    >
      {icon ? (
        <View className="mb-4 h-12 w-12 items-center justify-center rounded-full bg-brand-soft">
          {icon}
        </View>
      ) : null}
      <Text className="text-[17px] font-semibold text-ink text-center">{title}</Text>
      {subtitle ? (
        <Text className="mt-1.5 max-w-md text-center text-[14px] text-ink-muted">
          {subtitle}
        </Text>
      ) : null}
      {action ? <View className="mt-5">{action}</View> : null}
    </View>
  );
}
