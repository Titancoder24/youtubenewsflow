import { create } from 'zustand';
import { View, Text, Pressable } from 'react-native';
import { MotiView, AnimatePresence } from 'moti';
import { CheckCircle2, AlertCircle, Info, XCircle, X } from 'lucide-react-native';

type ToastKind = 'success' | 'error' | 'info' | 'warning';

interface ToastItem {
  id: string;
  kind: ToastKind;
  title: string;
  description?: string;
}

interface ToastStore {
  items: ToastItem[];
  push: (item: Omit<ToastItem, 'id'>) => void;
  dismiss: (id: string) => void;
}

const store = create<ToastStore>((set) => ({
  items: [],
  push(item) {
    const id = Math.random().toString(36).slice(2);
    set((s) => ({ items: [...s.items, { ...item, id }] }));
    setTimeout(() => {
      set((s) => ({ items: s.items.filter((t) => t.id !== id) }));
    }, 4500);
  },
  dismiss(id) {
    set((s) => ({ items: s.items.filter((t) => t.id !== id) }));
  },
}));

export const toast = {
  success: (title: string, description?: string) =>
    store.getState().push({ kind: 'success', title, description }),
  error: (title: string, description?: string) =>
    store.getState().push({ kind: 'error', title, description }),
  info: (title: string, description?: string) =>
    store.getState().push({ kind: 'info', title, description }),
  warning: (title: string, description?: string) =>
    store.getState().push({ kind: 'warning', title, description }),
};

const KIND_STYLES: Record<
  ToastKind,
  { icon: React.ReactNode; border: string; iconColor: string }
> = {
  success: { icon: <CheckCircle2 size={20} color="#10B981" />, border: 'border-l-state-success', iconColor: '#10B981' },
  error: { icon: <XCircle size={20} color="#EF4444" />, border: 'border-l-state-error', iconColor: '#EF4444' },
  info: { icon: <Info size={20} color="#3B82F6" />, border: 'border-l-state-info', iconColor: '#3B82F6' },
  warning: { icon: <AlertCircle size={20} color="#F59E0B" />, border: 'border-l-state-warning', iconColor: '#F59E0B' },
};

export function ToastHost() {
  const items = store((s) => s.items);
  const dismiss = store((s) => s.dismiss);

  return (
    <View
      pointerEvents="box-none"
      className="absolute right-4 top-4 z-50 gap-2"
      style={{ maxWidth: 360 }}
    >
      <AnimatePresence>
        {items.map((t) => {
          const s = KIND_STYLES[t.kind];
          return (
            <MotiView
              key={t.id}
              from={{ opacity: 0, translateY: -8 }}
              animate={{ opacity: 1, translateY: 0 }}
              exit={{ opacity: 0, translateY: -8 }}
              transition={{ type: 'timing', duration: 180 }}
              className={`flex-row items-start gap-3 rounded-lg border border-surface-border border-l-4 ${s.border} bg-white px-4 py-3 shadow-pop`}
              style={{ minWidth: 280 }}
            >
              <View className="pt-0.5">{s.icon}</View>
              <View className="flex-1">
                <Text className="text-[14px] font-semibold text-ink">{t.title}</Text>
                {t.description ? (
                  <Text className="mt-0.5 text-[13px] text-ink-muted">{t.description}</Text>
                ) : null}
              </View>
              <Pressable onPress={() => dismiss(t.id)}>
                <X size={16} color="#9CA3AF" />
              </Pressable>
            </MotiView>
          );
        })}
      </AnimatePresence>
    </View>
  );
}
