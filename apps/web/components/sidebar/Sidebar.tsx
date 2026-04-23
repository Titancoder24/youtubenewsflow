import { View, Text, Pressable, useWindowDimensions } from 'react-native';
import { usePathname, useRouter } from 'expo-router';
import {
  LayoutDashboard,
  Wand2,
  FolderClosed,
  Mic2,
  Image as ImageIcon,
  BarChart3,
  Settings as SettingsIcon,
  LogOut,
  type LucideIcon,
} from 'lucide-react-native';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import { useAuth } from '../../lib/auth';

interface NavItem {
  href: string;
  label: string;
  Icon: LucideIcon;
  disabled?: boolean;
  comingSoon?: boolean;
}

const NAV: NavItem[] = [
  { href: '/dashboard', label: 'Dashboard', Icon: LayoutDashboard },
  { href: '/projects/new', label: 'New Project', Icon: Wand2 },
  { href: '/library', label: 'Library', Icon: FolderClosed },
  { href: '/voiceover', label: 'Voiceover Lab', Icon: Mic2, disabled: true, comingSoon: true },
  { href: '/thumbnails', label: 'Thumbnail Studio', Icon: ImageIcon, disabled: true, comingSoon: true },
  { href: '/analytics', label: 'Analytics', Icon: BarChart3, disabled: true, comingSoon: true },
  { href: '/settings', label: 'Settings', Icon: SettingsIcon },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, signOut } = useAuth();
  const { width } = useWindowDimensions();

  if (width < 768) return null;

  const name =
    (user?.user_metadata?.full_name as string | undefined) ??
    user?.email?.split('@')[0] ??
    'Account';
  const email = user?.email ?? '';

  return (
    <View
      className="h-screen bg-white border-r border-surface-border"
      style={{ width: 264 }}
    >
      <View className="px-5 py-5 flex-row items-center gap-2">
        <View className="h-8 w-8 items-center justify-center rounded-md bg-brand">
          <Wand2 size={18} color="#fff" />
        </View>
        <Text
          className="text-[16px] font-bold text-ink"
          style={{ fontFamily: 'Plus Jakarta Sans, Inter, sans-serif' }}
        >
          Newsflow Studio
        </Text>
      </View>

      <View className="flex-1 px-3 gap-1">
        {NAV.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== '/dashboard' && pathname.startsWith(item.href));
          const color = active ? '#FF0033' : '#6B7280';
          const Icon = item.Icon;
          return (
            <Pressable
              key={item.href}
              disabled={item.disabled}
              onPress={() => !item.disabled && router.push(item.href as any)}
              className={`flex-row items-center gap-3 rounded-md px-3 py-2.5 ${
                active ? 'bg-brand-soft' : 'hover:bg-surface-sunken'
              } ${item.disabled ? 'opacity-50' : ''}`}
            >
              <Icon size={18} color={color} />
              <Text
                className={`flex-1 text-[14px] font-medium ${
                  active ? 'text-brand' : 'text-ink'
                }`}
              >
                {item.label}
              </Text>
              {item.comingSoon ? <Badge variant="neutral">Soon</Badge> : null}
            </Pressable>
          );
        })}
      </View>

      <View className="border-t border-surface-border p-3">
        <View className="flex-row items-center gap-3 rounded-md px-2 py-2">
          <Avatar name={name} />
          <View className="flex-1">
            <Text className="text-[13px] font-semibold text-ink" numberOfLines={1}>
              {name}
            </Text>
            <Text className="text-[12px] text-ink-muted" numberOfLines={1}>
              {email}
            </Text>
          </View>
          <Pressable onPress={() => signOut()} className="p-2 rounded-md hover:bg-surface-sunken">
            <LogOut size={16} color="#6B7280" />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

export function BottomTabs() {
  const pathname = usePathname();
  const router = useRouter();
  const { width } = useWindowDimensions();
  if (width >= 768) return null;

  const items = NAV.filter((n) => !n.disabled);
  return (
    <View
      className="flex-row items-center justify-around border-t border-surface-border bg-white px-2 py-2"
      style={{ position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 10 }}
    >
      {items.slice(0, 4).map((item) => {
        const active =
          pathname === item.href ||
          (item.href !== '/dashboard' && pathname.startsWith(item.href));
        const color = active ? '#FF0033' : '#6B7280';
        const Icon = item.Icon;
        return (
          <Pressable
            key={item.href}
            onPress={() => router.push(item.href as any)}
            className="items-center justify-center px-3 py-1.5"
          >
            <Icon size={18} color={color} />
            <Text
              className={`text-[10px] mt-0.5 ${active ? 'text-brand font-semibold' : 'text-ink-muted'}`}
            >
              {item.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
