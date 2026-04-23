import { forwardRef, type ReactNode } from 'react';
import {
  TextInput,
  View,
  Text,
  type TextInputProps,
  type TextInput as TextInputType,
} from 'react-native';

export interface InputProps extends Omit<TextInputProps, 'className'> {
  label?: string;
  helper?: string;
  error?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
  inputClassName?: string;
}

export const Input = forwardRef<TextInputType, InputProps>(function Input(props, ref) {
  const {
    label,
    helper,
    error,
    leftIcon,
    rightIcon,
    className = '',
    inputClassName = '',
    ...rest
  } = props;

  const borderColor = error
    ? 'border-state-error'
    : 'border-surface-border focus:border-ink';

  return (
    <View className={className}>
      {label ? (
        <Text className="text-[13px] font-medium text-ink mb-1.5">{label}</Text>
      ) : null}
      <View
        className={`flex-row items-center rounded-lg border bg-white px-3 h-11 ${borderColor}`}
      >
        {leftIcon ? <View className="mr-2">{leftIcon}</View> : null}
        <TextInput
          ref={ref}
          placeholderTextColor="#9CA3AF"
          className={`flex-1 text-[14px] text-ink outline-none ${inputClassName}`}
          {...rest}
        />
        {rightIcon ? <View className="ml-2">{rightIcon}</View> : null}
      </View>
      {error ? (
        <Text className="text-[12px] text-state-error mt-1.5">{error}</Text>
      ) : helper ? (
        <Text className="text-[12px] text-ink-muted mt-1.5">{helper}</Text>
      ) : null}
    </View>
  );
});
