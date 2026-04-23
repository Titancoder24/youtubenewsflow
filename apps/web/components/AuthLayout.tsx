import { View, Text, ScrollView } from 'react-native';
import { useWindowDimensions } from 'react-native';
import type { ReactNode } from 'react';
import { Wand2 } from 'lucide-react-native';

interface AuthLayoutProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function AuthSplitLayout({ title, subtitle, children, footer }: AuthLayoutProps) {
  const { width } = useWindowDimensions();
  const isWide = width >= 900;

  return (
    <View className="flex-1 flex-row bg-surface">
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24 }}
        className="flex-1"
      >
        <View className="mx-auto w-full max-w-md">
          <View className="mb-8 flex-row items-center gap-2">
            <View className="h-8 w-8 items-center justify-center rounded-md bg-brand">
              <Wand2 size={18} color="#fff" />
            </View>
            <Text className="text-[18px] font-bold text-ink" style={{ fontFamily: 'Plus Jakarta Sans, Inter, sans-serif' }}>
              Newsflow Studio
            </Text>
          </View>
          <Text className="text-[26px] font-bold text-ink mb-2" style={{ letterSpacing: -0.5 }}>
            {title}
          </Text>
          {subtitle ? (
            <Text className="text-[15px] text-ink-muted mb-7">{subtitle}</Text>
          ) : (
            <View className="h-7" />
          )}
          {children}
          {footer ? <View className="mt-6">{footer}</View> : null}
        </View>
      </ScrollView>

      {isWide ? (
        <View className="w-[44%] items-center justify-center p-12" style={{ backgroundColor: '#FF0033' }}>
          <View className="max-w-sm">
            <Text className="text-white text-[32px] font-bold leading-tight mb-4" style={{ letterSpacing: -0.5 }}>
              AI-powered YouTube news Shorts — in minutes, not hours.
            </Text>
            <Text className="text-white/80 text-[15px] leading-relaxed">
              Paste competitor URLs, your own script, or just a topic. Newsflow writes an original
              Tamil script, generates matching visuals, narrates it, and delivers a finished 9:16
              video ready to upload.
            </Text>
          </View>
        </View>
      ) : null}
    </View>
  );
}
