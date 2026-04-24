import { useMemo, useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import {
  ArrowLeft,
  ArrowRight,
  Wand2,
  Youtube,
  FileText,
  Lightbulb,
  Shield,
  AlertTriangle,
  Globe,
} from 'lucide-react-native';
import { createProjectSchema, type InputMode, type ProjectLanguage } from '@newsflow/shared';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Textarea } from '../../../components/ui/Textarea';
import { Select } from '../../../components/ui/Select';
import { Tabs } from '../../../components/ui/Tabs';
import { toast } from '../../../components/ui/Toast';
import { Stepper } from '../../../components/project/Stepper';
import { UrlInputList } from '../../../components/project/UrlInputList';
import { DurationPicker } from '../../../components/project/DurationPicker';
import { VoicePicker } from '../../../components/project/VoicePicker';
import { useCreateProject, useGenerateProject } from '../../../lib/queries';

const STEPS = [{ label: 'Source' }, { label: 'Settings' }, { label: 'Review' }];

export default function NewProject() {
  const router = useRouter();
  const [current, setCurrent] = useState(0);

  const [inputMode, setInputMode] = useState<InputMode>('urls');
  const [urls, setUrls] = useState<string[]>(['', '']);
  const [userScript, setUserScript] = useState('');
  const [title, setTitle] = useState('');
  const [topic, setTopic] = useState('');
  const [language, setLanguage] = useState<ProjectLanguage>('ta');
  const [duration, setDuration] = useState(30);
  const [voiceId, setVoiceId] = useState<string | null>(null);
  const [voiceName, setVoiceName] = useState<string | null>(null);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const createMutation = useCreateProject();
  const generateMutation = useGenerateProject();

  const cleanUrls = useMemo(() => urls.map((u) => u.trim()).filter(Boolean), [urls]);

  function validateStep1(): boolean {
    const e: Record<string, string> = {};
    if (inputMode === 'urls') {
      if (cleanUrls.length < 1) e.source_urls = 'Add at least one YouTube URL';
    } else if (inputMode === 'script') {
      if (userScript.trim().length < 50)
        e.user_script = 'Paste at least a short paragraph (50+ characters)';
    } else if (inputMode === 'topic' || inputMode === 'research') {
      if (topic.trim().length < 3) e.topic = 'Topic is required';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function validateStep2(): boolean {
    const e: Record<string, string> = {};
    if (title.trim().length < 1) e.title = 'Title is required';
    if ((inputMode === 'topic' || inputMode === 'research') && topic.trim().length < 3)
      e.topic = 'Topic is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleCreate() {
    const payload = createProjectSchema.safeParse({
      title: title.trim(),
      topic: topic.trim() || null,
      language,
      duration_seconds: duration,
      input_mode: inputMode,
      source_urls: inputMode === 'urls' ? cleanUrls : null,
      user_script:
        inputMode === 'script'
          ? userScript
          : inputMode === 'research' && userScript.trim()
            ? userScript
            : null,
      voice_id: voiceId,
    });
    if (!payload.success) {
      const flat: Record<string, string> = {};
      for (const issue of payload.error.issues)
        flat[issue.path.join('.') || 'form'] = issue.message;
      setErrors(flat);
      return;
    }
    try {
      const project = await createMutation.mutateAsync(payload.data);
      await generateMutation.mutateAsync(project.id);
      toast.success('Project created', 'Generation has started.');
      router.replace(`/projects/${project.id}`);
    } catch (e) {
      toast.error('Could not create project', e instanceof Error ? e.message : undefined);
    }
  }

  return (
    <ScrollView className="flex-1">
      <View className="mx-auto w-full max-w-3xl px-6 md:px-8 py-8 md:py-10 pb-24">
        <View className="mb-8">
          <Text
            className="text-[24px] font-bold text-ink"
            style={{ letterSpacing: -0.3, fontFamily: 'Plus Jakarta Sans, Inter, sans-serif' }}
          >
            New project
          </Text>
          <Text className="text-[14px] text-ink-muted mt-1">
            Pick how you want to start. We'll write the script, generate visuals, narrate it, and
            deliver a finished video.
          </Text>
        </View>

        <Stepper current={current} steps={STEPS} />

        <View className="mt-8">
          {current === 0 ? (
            <Card>
              <Card.Body className="gap-6">
                <View>
                  <Text className="text-[15px] font-semibold text-ink mb-3">Choose your source</Text>
                  <Tabs
                    variant="card"
                    value={inputMode}
                    onChange={(v) => {
                      setInputMode(v as InputMode);
                      setErrors({});
                    }}
                    items={[
                      {
                        value: 'urls',
                        label: 'From YouTube URLs',
                        icon: <Youtube size={16} color={inputMode === 'urls' ? '#FF0033' : '#6B7280'} />,
                        helper: 'Paste 1–5 competitor videos as research',
                      },
                      {
                        value: 'research',
                        label: 'Research from web',
                        icon: <Globe size={16} color={inputMode === 'research' ? '#FF0033' : '#6B7280'} />,
                        helper: 'Perplexity Sonar Pro fetches live news',
                      },
                      {
                        value: 'script',
                        label: 'Paste your script',
                        icon: <FileText size={16} color={inputMode === 'script' ? '#FF0033' : '#6B7280'} />,
                        helper: 'Your story, your words — we format it',
                      },
                      {
                        value: 'topic',
                        label: 'Just a topic',
                        icon: <Lightbulb size={16} color={inputMode === 'topic' ? '#FF0033' : '#6B7280'} />,
                        helper: 'AI writes from general knowledge',
                      },
                    ]}
                  />
                </View>

                {inputMode === 'urls' ? (
                  <View className="gap-4">
                    <View>
                      <Text className="text-[13px] font-medium text-ink mb-1.5">
                        Competitor video URLs
                      </Text>
                      <UrlInputList urls={urls} onChange={setUrls} error={errors.source_urls} />
                    </View>
                    <View className="flex-row items-start gap-2 rounded-md bg-surface-sunken p-3">
                      <Shield size={16} color="#6B7280" />
                      <Text className="flex-1 text-[12px] text-ink-muted leading-relaxed">
                        We fetch the transcripts only. The video, audio, and images are never used
                        — our AI rewrites everything from scratch to stay copyright-safe.
                      </Text>
                    </View>
                  </View>
                ) : null}

                {inputMode === 'research' ? (
                  <View className="gap-4">
                    <Input
                      label="Topic or headline"
                      value={topic}
                      onChangeText={setTopic}
                      placeholder="e.g., Chennai floods relief update"
                      error={errors.topic}
                    />
                    <Textarea
                      label="Extra context (optional)"
                      rows={4}
                      value={userScript}
                      onChangeText={setUserScript}
                      placeholder="Any angles, constraints, or extra facts you want the researcher to prioritise…"
                    />
                    <View className="flex-row items-start gap-2 rounded-md bg-blue-50 border border-blue-200 p-3">
                      <Globe size={16} color="#3B82F6" />
                      <Text className="flex-1 text-[12px] text-state-info leading-relaxed">
                        Perplexity Sonar Pro searches the live web, produces a cited factual
                        briefing, then Gemini turns it into an original Tamil script. Citations are
                        attached to the project for your review.
                      </Text>
                    </View>
                  </View>
                ) : null}

                {inputMode === 'script' ? (
                  <View className="gap-4">
                    <Textarea
                      label="Your script or story"
                      helper="Paste your article, blog post, or draft. Your voice stays your voice — we just format it into scenes."
                      rows={10}
                      value={userScript}
                      onChangeText={setUserScript}
                      placeholder="Paste your story here (at least 50 characters)…"
                      error={errors.user_script}
                    />
                  </View>
                ) : null}

                {inputMode === 'topic' ? (
                  <View className="gap-4">
                    <Input
                      label="Topic or headline"
                      value={topic}
                      onChangeText={setTopic}
                      placeholder="e.g., Chennai floods relief update"
                      error={errors.topic}
                    />
                    <Textarea
                      label="Extra context (optional)"
                      rows={4}
                      value={userScript}
                      onChangeText={setUserScript}
                      placeholder="Any facts, angles or details you want included…"
                    />
                    <View className="flex-row items-start gap-2 rounded-md bg-amber-50 border border-amber-200 p-3">
                      <AlertTriangle size={16} color="#F59E0B" />
                      <Text className="flex-1 text-[12px] text-state-warning leading-relaxed">
                        No source = AI-generated from general knowledge. Verify facts before publishing.
                      </Text>
                    </View>
                  </View>
                ) : null}
              </Card.Body>
              <Card.Footer>
                <View className="flex-row justify-end gap-2">
                  <Button
                    onPress={() => {
                      if (validateStep1()) setCurrent(1);
                    }}
                    rightIcon={<ArrowRight size={16} color="#fff" />}
                  >
                    Continue
                  </Button>
                </View>
              </Card.Footer>
            </Card>
          ) : null}

          {current === 1 ? (
            <Card>
              <Card.Body className="gap-5">
                <Input
                  label="Project title"
                  value={title}
                  onChangeText={setTitle}
                  placeholder="A short internal name for this video"
                  error={errors.title}
                />
                <Input
                  label={
                    inputMode === 'topic' || inputMode === 'research' ? 'Topic' : 'Topic (optional)'
                  }
                  value={topic}
                  onChangeText={setTopic}
                  placeholder="One-line summary of the news"
                  error={errors.topic}
                />
                <Select<ProjectLanguage>
                  label="Language"
                  value={language}
                  onChange={(v) => {
                    setLanguage(v);
                    // Changing language invalidates the previously selected voice.
                    setVoiceId(null);
                    setVoiceName(null);
                  }}
                  options={[
                    { value: 'ta', label: 'Tamil' },
                    { value: 'en', label: 'English' },
                    { value: 'hi', label: 'Hindi' },
                  ]}
                  helper="Narration + subtitles will be in this language."
                />
                <DurationPicker value={duration} onChange={setDuration} />
                <VoicePicker
                  language={language}
                  value={voiceId}
                  onChange={(id, v) => {
                    setVoiceId(id);
                    setVoiceName(v.name);
                  }}
                />
              </Card.Body>
              <Card.Footer>
                <View className="flex-row justify-between">
                  <Button
                    variant="secondary"
                    onPress={() => setCurrent(0)}
                    leftIcon={<ArrowLeft size={16} color="#0A0A0A" />}
                  >
                    Back
                  </Button>
                  <Button
                    onPress={() => {
                      if (validateStep2()) setCurrent(2);
                    }}
                    rightIcon={<ArrowRight size={16} color="#fff" />}
                  >
                    Review
                  </Button>
                </View>
              </Card.Footer>
            </Card>
          ) : null}

          {current === 2 ? (
            <Card>
              <Card.Header>
                <Text className="text-[16px] font-semibold text-ink">Review and generate</Text>
              </Card.Header>
              <Card.Body className="gap-4">
                <ReviewRow
                  label="Source"
                  value={
                    inputMode === 'urls'
                      ? `${cleanUrls.length} YouTube URL${cleanUrls.length === 1 ? '' : 's'}`
                      : inputMode === 'script'
                        ? 'Your own script'
                        : inputMode === 'research'
                          ? 'Live web research (Perplexity Sonar Pro)'
                          : 'Topic only'
                  }
                />
                <ReviewRow label="Title" value={title} />
                {topic ? <ReviewRow label="Topic" value={topic} /> : null}
                <ReviewRow
                  label="Language"
                  value={{ ta: 'Tamil', en: 'English', hi: 'Hindi' }[language]}
                />
                <ReviewRow label="Duration" value={`${duration} seconds`} />
                <ReviewRow label="Voice" value={voiceName ?? 'Default'} />
                <View className="mt-2 rounded-md bg-surface-sunken p-4">
                  <Text className="text-[12px] font-medium uppercase tracking-wider text-ink-muted mb-1">
                    Estimated cost
                  </Text>
                  <Text className="text-[18px] font-bold text-ink">~$0.20</Text>
                </View>
              </Card.Body>
              <Card.Footer>
                <View className="flex-row justify-between">
                  <Button
                    variant="secondary"
                    onPress={() => setCurrent(1)}
                    leftIcon={<ArrowLeft size={16} color="#0A0A0A" />}
                  >
                    Back
                  </Button>
                  <Button
                    onPress={handleCreate}
                    loading={createMutation.isPending || generateMutation.isPending}
                    leftIcon={<Wand2 size={16} color="#fff" />}
                  >
                    Generate video
                  </Button>
                </View>
              </Card.Footer>
            </Card>
          ) : null}
        </View>
      </View>
    </ScrollView>
  );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <View className="flex-row justify-between items-start border-b border-surface-border pb-3">
      <Text className="text-[13px] font-medium uppercase tracking-wider text-ink-muted">
        {label}
      </Text>
      <Text className="text-[14px] text-ink text-right flex-1 ml-4" numberOfLines={2}>
        {value}
      </Text>
    </View>
  );
}
