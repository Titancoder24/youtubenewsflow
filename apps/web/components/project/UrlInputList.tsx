import { View, Text, Pressable, Image } from 'react-native';
import { Plus, Trash2, Youtube } from 'lucide-react-native';
import { Input } from '../ui/Input';
import { youtubeUrlRegex } from '@newsflow/shared';

interface Props {
  urls: string[];
  onChange: (urls: string[]) => void;
  error?: string;
}

function extractYouTubeId(url: string): string | null {
  if (!youtubeUrlRegex.test(url)) return null;
  try {
    const u = new URL(url);
    if (u.hostname.includes('youtu.be')) return u.pathname.slice(1).split('/')[0] ?? null;
    if (u.pathname.startsWith('/shorts/')) return u.pathname.split('/')[2] ?? null;
    return u.searchParams.get('v');
  } catch {
    return null;
  }
}

export function UrlInputList({ urls, onChange, error }: Props) {
  const updateAt = (i: number, v: string) => {
    const next = [...urls];
    next[i] = v;
    onChange(next);
  };

  const removeAt = (i: number) => {
    if (urls.length <= 1) return;
    onChange(urls.filter((_, idx) => idx !== i));
  };

  const add = () => {
    if (urls.length >= 5) return;
    onChange([...urls, '']);
  };

  return (
    <View className="gap-3">
      {urls.map((url, i) => {
        const id = extractYouTubeId(url);
        const thumb = id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null;
        return (
          <View key={i} className="flex-row items-center gap-3">
            <View className="h-[68px] w-[120px] overflow-hidden rounded-md bg-surface-sunken items-center justify-center">
              {thumb ? (
                // eslint-disable-next-line jsx-a11y/alt-text
                <Image source={{ uri: thumb }} style={{ width: 120, height: 68 }} />
              ) : (
                <Youtube size={22} color="#9CA3AF" />
              )}
            </View>
            <View className="flex-1">
              <Input
                value={url}
                onChangeText={(v) => updateAt(i, v)}
                placeholder="https://www.youtube.com/watch?v=…"
                autoCapitalize="none"
              />
            </View>
            <Pressable
              onPress={() => removeAt(i)}
              disabled={urls.length <= 1}
              className={`h-11 w-11 items-center justify-center rounded-md border border-surface-border ${
                urls.length <= 1 ? 'opacity-30' : 'hover:bg-surface-sunken'
              }`}
            >
              <Trash2 size={16} color="#6B7280" />
            </Pressable>
          </View>
        );
      })}
      {error ? <Text className="text-[12px] text-state-error">{error}</Text> : null}
      <Pressable
        onPress={add}
        disabled={urls.length >= 5}
        className={`flex-row items-center justify-center gap-2 rounded-md border border-dashed border-surface-border py-3 ${
          urls.length >= 5 ? 'opacity-40' : 'hover:bg-surface-sunken'
        }`}
      >
        <Plus size={16} color="#6B7280" />
        <Text className="text-[13px] font-medium text-ink-muted">
          {urls.length >= 5 ? 'Maximum 5 URLs' : 'Add another URL'}
        </Text>
      </Pressable>
    </View>
  );
}
