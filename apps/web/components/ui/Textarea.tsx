import { forwardRef } from 'react';
import {
  TextInput,
  View,
  Text,
  type TextInputProps,
  type TextInput as TextInputType,
} from 'react-native';

export interface TextareaProps extends Omit<TextInputProps, 'className' | 'multiline'> {
  label?: string;
  helper?: string;
  error?: string;
  rows?: number;
  className?: string;
}

export const Textarea = forwardRef<TextInputType, TextareaProps>(function Textarea(props, ref) {
  const { label, helper, error, rows = 6, className = '', style, ...rest } = props;
  const borderColor = error ? 'border-state-error' : 'border-surface-border focus:border-ink';

  return (
    <View className={className}>
      {label ? (
        <Text className="text-[13px] font-medium text-ink mb-1.5">{label}</Text>
      ) : null}
      <View className={`rounded-lg border bg-white px-3 py-3 ${borderColor}`}>
        <TextInput
          ref={ref}
          multiline
          textAlignVertical="top"
          placeholderTextColor="#9CA3AF"
          style={[{ minHeight: rows * 22 }, style]}
          className="text-[14px] text-ink outline-none"
          {...rest}
        />
      </View>
      {error ? (
        <Text className="text-[12px] text-state-error mt-1.5">{error}</Text>
      ) : helper ? (
        <Text className="text-[12px] text-ink-muted mt-1.5">{helper}</Text>
      ) : null}
    </View>
  );
});
