import { View, type ViewProps } from 'react-native';
import type { ReactNode } from 'react';

interface CardProps extends ViewProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'flat';
}

export function Card({ children, className = '', variant = 'default', ...rest }: CardProps) {
  const base =
    variant === 'flat'
      ? 'bg-surface border border-surface-border rounded-xl'
      : 'bg-surface border border-surface-border rounded-xl shadow-card';
  return (
    <View className={`${base} ${className}`} {...rest}>
      {children}
    </View>
  );
}

Card.Header = function CardHeader({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <View className={`px-6 pt-6 pb-4 border-b border-surface-border ${className}`}>
      {children}
    </View>
  );
};

Card.Body = function CardBody({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return <View className={`px-6 py-6 ${className}`}>{children}</View>;
};

Card.Footer = function CardFooter({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <View
      className={`px-6 py-4 border-t border-surface-border bg-surface-raised rounded-b-xl ${className}`}
    >
      {children}
    </View>
  );
};
