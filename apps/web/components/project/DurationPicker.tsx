import { View, Text, Pressable } from 'react-native';

const DURATIONS = [10, 20, 30, 45, 60];

interface Props {
  value: number;
  onChange: (value: number) => void;
}

export function DurationPicker({ value, onChange }: Props) {
  return (
    <View>
      <Text className="text-[13px] font-medium text-ink mb-1.5">Duration</Text>
      <View className="flex-row flex-wrap gap-2">
        {DURATIONS.map((d) => {
          const active = d === value;
          return (
            <Pressable
              key={d}
              onPress={() => onChange(d)}
              className={`min-w-[70px] items-center justify-center rounded-md border px-4 py-2.5 ${
                active
                  ? 'border-brand bg-brand-soft'
                  : 'border-surface-border bg-white hover:bg-surface-sunken'
              }`}
            >
              <Text
                className={`text-[14px] font-semibold ${active ? 'text-brand' : 'text-ink'}`}
              >
                {d}s
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
