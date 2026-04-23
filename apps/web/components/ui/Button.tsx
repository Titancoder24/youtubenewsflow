import { forwardRef, type ReactNode } from 'react';
import {
  ActivityIndicator,
  Pressable,
  Text,
  View,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

export interface ButtonProps extends Omit<PressableProps, 'children' | 'style'> {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  loading?: boolean;
  block?: boolean;
  className?: string;
  style?: StyleProp<ViewStyle>;
}

const VARIANT_CLASSES: Record<Variant, { bg: string; text: string; border: string; hover: string }> =
  {
    primary: {
      bg: 'bg-brand',
      text: 'text-white',
      border: 'border border-brand',
      hover: 'hover:bg-brand-hover',
    },
    secondary: {
      bg: 'bg-white',
      text: 'text-ink',
      border: 'border border-surface-border',
      hover: 'hover:bg-surface-sunken',
    },
    ghost: {
      bg: 'bg-transparent',
      text: 'text-ink',
      border: 'border border-transparent',
      hover: 'hover:bg-surface-sunken',
    },
    danger: {
      bg: 'bg-state-error',
      text: 'text-white',
      border: 'border border-state-error',
      hover: 'hover:opacity-90',
    },
  };

const SIZE_CLASSES: Record<Size, { padX: string; padY: string; text: string; height: string }> = {
  sm: { padX: 'px-3', padY: 'py-1.5', text: 'text-[13px]', height: 'h-8' },
  md: { padX: 'px-4', padY: 'py-2', text: 'text-[14px]', height: 'h-10' },
  lg: { padX: 'px-5', padY: 'py-3', text: 'text-[15px]', height: 'h-12' },
};

export const Button = forwardRef<View, ButtonProps>(function Button(props, ref) {
  const {
    children,
    variant = 'primary',
    size = 'md',
    leftIcon,
    rightIcon,
    loading,
    block,
    disabled,
    className = '',
    style,
    ...rest
  } = props;

  const v = VARIANT_CLASSES[variant];
  const s = SIZE_CLASSES[size];
  const disabledClass = disabled || loading ? 'opacity-50' : '';

  return (
    <Pressable
      ref={ref}
      disabled={disabled || loading}
      {...rest}
      style={style}
      className={`flex-row items-center justify-center rounded-lg ${s.padX} ${s.padY} ${s.height} ${v.bg} ${v.border} ${v.hover} ${disabledClass} ${block ? 'w-full' : ''} ${className}`}
    >
      {loading ? (
        <ActivityIndicator size="small" color={variant === 'primary' || variant === 'danger' ? '#fff' : '#0A0A0A'} />
      ) : leftIcon ? (
        <View className="mr-2">{leftIcon}</View>
      ) : null}
      <Text className={`${v.text} font-semibold ${s.text}`}>
        {typeof children === 'string' ? children : children}
      </Text>
      {rightIcon && !loading ? <View className="ml-2">{rightIcon}</View> : null}
    </Pressable>
  );
});
