import { View, Text } from 'react-native';
import type { ReactNode } from 'react';

type Variant = 'neutral' | 'success' | 'warning' | 'error' | 'info' | 'brand';

interface BadgeProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  leftIcon?: ReactNode;
}

const STYLES: Record<Variant, { bg: string; text: string; border: string }> = {
  neutral: { bg: 'bg-surface-sunken', text: 'text-ink', border: 'border-surface-border' },
  success: { bg: 'bg-emerald-50', text: 'text-state-success', border: 'border-emerald-200' },
  warning: { bg: 'bg-amber-50', text: 'text-state-warning', border: 'border-amber-200' },
  error: { bg: 'bg-red-50', text: 'text-state-error', border: 'border-red-200' },
  info: { bg: 'bg-blue-50', text: 'text-state-info', border: 'border-blue-200' },
  brand: { bg: 'bg-brand-soft', text: 'text-brand', border: 'border-brand/20' },
};

export function Badge({ children, variant = 'neutral', className = '', leftIcon }: BadgeProps) {
  const s = STYLES[variant];
  return (
    <View
      className={`flex-row items-center self-start rounded-full border ${s.bg} ${s.border} px-2.5 py-0.5 ${className}`}
    >
      {leftIcon ? <View className="mr-1">{leftIcon}</View> : null}
      <Text className={`text-[11px] font-medium uppercase tracking-wider ${s.text}`}>
        {children}
      </Text>
    </View>
  );
}
