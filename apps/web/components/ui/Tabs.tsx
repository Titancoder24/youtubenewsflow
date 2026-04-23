import { Pressable, View, Text } from 'react-native';
import type { ReactNode } from 'react';

export interface TabItem {
  value: string;
  label: string;
  icon?: ReactNode;
  helper?: string;
}

interface TabsProps {
  value: string;
  onChange: (value: string) => void;
  items: TabItem[];
  variant?: 'line' | 'card';
  className?: string;
}

export function Tabs({ value, onChange, items, variant = 'line', className = '' }: TabsProps) {
  if (variant === 'card') {
    return (
      <View className={`flex-row gap-3 ${className}`}>
        {items.map((item) => {
          const active = item.value === value;
          return (
            <Pressable
              key={item.value}
              onPress={() => onChange(item.value)}
              className={`flex-1 rounded-lg border px-4 py-4 ${
                active
                  ? 'border-brand bg-brand-soft'
                  : 'border-surface-border bg-white hover:bg-surface-sunken'
              }`}
            >
              <View className="flex-row items-center gap-2">
                {item.icon ? <View>{item.icon}</View> : null}
                <Text
                  className={`text-[14px] font-semibold ${active ? 'text-brand' : 'text-ink'}`}
                >
                  {item.label}
                </Text>
              </View>
              {item.helper ? (
                <Text className="mt-1 text-[12px] text-ink-muted">{item.helper}</Text>
              ) : null}
            </Pressable>
          );
        })}
      </View>
    );
  }

  return (
    <View className={`flex-row border-b border-surface-border ${className}`}>
      {items.map((item) => {
        const active = item.value === value;
        return (
          <Pressable
            key={item.value}
            onPress={() => onChange(item.value)}
            className={`px-4 py-2.5 ${active ? 'border-b-2 border-brand' : ''}`}
          >
            <Text
              className={`text-[14px] font-medium ${active ? 'text-brand' : 'text-ink-muted'}`}
            >
              {item.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
