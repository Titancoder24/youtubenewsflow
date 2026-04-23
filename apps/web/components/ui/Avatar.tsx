import { View, Text } from 'react-native';

interface AvatarProps {
  name: string;
  email?: string;
  size?: number;
  className?: string;
}

export function Avatar({ name, size = 36, className = '' }: AvatarProps) {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <View
      className={`items-center justify-center rounded-full bg-brand-soft ${className}`}
      style={{ width: size, height: size }}
    >
      <Text
        className="font-semibold text-brand"
        style={{ fontSize: Math.round(size * 0.38) }}
      >
        {initials || '?'}
      </Text>
    </View>
  );
}
