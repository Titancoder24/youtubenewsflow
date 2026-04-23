import { View, Text } from 'react-native';
import { Check } from 'lucide-react-native';

interface StepperProps {
  current: number;
  steps: { label: string }[];
}

export function Stepper({ current, steps }: StepperProps) {
  return (
    <View className="flex-row items-center w-full">
      {steps.map((step, idx) => {
        const done = idx < current;
        const active = idx === current;
        return (
          <View key={idx} className="flex-row items-center flex-1">
            <View className="flex-row items-center">
              <View
                className={`h-8 w-8 items-center justify-center rounded-full border-2 ${
                  done
                    ? 'bg-brand border-brand'
                    : active
                      ? 'bg-white border-brand'
                      : 'bg-white border-surface-border'
                }`}
              >
                {done ? (
                  <Check size={14} color="#fff" />
                ) : (
                  <Text
                    className={`text-[13px] font-semibold ${active ? 'text-brand' : 'text-ink-subtle'}`}
                  >
                    {idx + 1}
                  </Text>
                )}
              </View>
              <Text
                className={`ml-2.5 text-[13px] font-medium ${
                  active ? 'text-ink' : done ? 'text-ink-muted' : 'text-ink-subtle'
                }`}
              >
                {step.label}
              </Text>
            </View>
            {idx < steps.length - 1 ? (
              <View
                className={`h-0.5 mx-4 flex-1 ${done ? 'bg-brand' : 'bg-surface-border'}`}
              />
            ) : null}
          </View>
        );
      })}
    </View>
  );
}
