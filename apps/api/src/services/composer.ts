import path from 'node:path';
import ffmpeg from 'fluent-ffmpeg';
import type { ElevenLabsAlignment, Scene } from '@newsflow/shared';

if (process.env.FFMPEG_PATH) ffmpeg.setFfmpegPath(process.env.FFMPEG_PATH);
if (process.env.FFPROBE_PATH) ffmpeg.setFfprobePath(process.env.FFPROBE_PATH);

const FPS = 30;
const WIDTH = 1080;
const HEIGHT = 1920;

export function computeSceneDurations(args: {
  scenes: Scene[];
  alignment: ElevenLabsAlignment;
  targetTotalSeconds: number;
}): number[] {
  const { scenes, alignment, targetTotalSeconds } = args;
  const { characters, character_end_times_seconds } = alignment;
  const totalAudio =
    character_end_times_seconds[character_end_times_seconds.length - 1] ?? targetTotalSeconds;

  const fullText = characters.join('');
  const markers = scenes.map((s) => s.narration.trim());

  const boundaries: number[] = [];
  let cursor = 0;
  for (const marker of markers) {
    const idx = fullText.indexOf(marker, cursor);
    if (idx < 0) {
      boundaries.push(-1);
      continue;
    }
    const endCharIdx = idx + marker.length - 1;
    const endTime =
      character_end_times_seconds[endCharIdx] ??
      character_end_times_seconds[character_end_times_seconds.length - 1] ??
      totalAudio;
    boundaries.push(endTime);
    cursor = idx + marker.length;
  }

  const fallbackPerScene = totalAudio / scenes.length;
  const durations: number[] = [];
  let prevEnd = 0;
  for (let i = 0; i < scenes.length; i++) {
    const end = boundaries[i];
    if (end && end > prevEnd) {
      durations.push(Number((end - prevEnd).toFixed(3)));
      prevEnd = end;
    } else {
      durations.push(Number(fallbackPerScene.toFixed(3)));
      prevEnd = (i + 1) * fallbackPerScene;
    }
  }

  const sum = durations.reduce((a, b) => a + b, 0);
  const last = durations[durations.length - 1] ?? 0;
  if (sum < totalAudio) {
    durations[durations.length - 1] = Number((last + (totalAudio - sum)).toFixed(3));
  }

  return durations;
}

export async function composeFinalVideoFiles(args: {
  imagePaths: string[];
  sceneDurations: number[];
  audioPath: string;
  srtPath: string;
  outputPath: string;
  tmpDir: string;
}): Promise<void> {
  const { imagePaths, sceneDurations, audioPath, srtPath, outputPath, tmpDir } = args;

  const sceneClips: string[] = [];
  for (let i = 0; i < imagePaths.length; i++) {
    const img = imagePaths[i]!;
    const dur = Math.max(0.8, sceneDurations[i] ?? 2);
    const clipPath = path.join(tmpDir, `scene-${String(i).padStart(2, '0')}.mp4`);
    await makeSceneClip(img, dur, clipPath);
    sceneClips.push(clipPath);
  }

  const listFilePath = path.join(tmpDir, 'concat.txt');
  const concatBody = sceneClips.map((p) => `file '${p.replace(/'/g, "'\\''")}'`).join('\n');
  const fs = await import('node:fs/promises');
  await fs.writeFile(listFilePath, concatBody, 'utf8');

  const silentConcatPath = path.join(tmpDir, 'silent-concat.mp4');
  await concatClips(listFilePath, silentConcatPath);

  await finalMux({
    silentVideoPath: silentConcatPath,
    audioPath,
    srtPath,
    outputPath,
  });
}

async function makeSceneClip(
  imagePath: string,
  durationS: number,
  outPath: string,
): Promise<void> {
  const frames = Math.max(2, Math.ceil(durationS * FPS));
  return new Promise<void>((resolve, reject) => {
    ffmpeg()
      .input(imagePath)
      .inputOptions(['-loop 1'])
      .complexFilter([
        {
          filter: 'scale',
          options: { w: WIDTH, h: HEIGHT, force_original_aspect_ratio: 'increase' },
        },
        { filter: 'crop', options: { w: WIDTH, h: HEIGHT } },
        {
          filter: 'zoompan',
          options: {
            z: "'min(zoom+0.0015,1.15)'",
            d: frames,
            s: `${WIDTH}x${HEIGHT}`,
            fps: FPS,
          },
        },
      ])
      .outputOptions([
        `-t ${durationS}`,
        '-pix_fmt yuv420p',
        '-c:v libx264',
        '-preset fast',
        `-r ${FPS}`,
        '-an',
      ])
      .on('end', () => resolve())
      .on('error', (err) => reject(err))
      .save(outPath);
  });
}

async function concatClips(listFilePath: string, outPath: string): Promise<void> {
  return new Promise<void>((resolve, reject) => {
    ffmpeg()
      .input(listFilePath)
      .inputOptions(['-f concat', '-safe 0'])
      .outputOptions(['-c copy'])
      .on('end', () => resolve())
      .on('error', (err) => reject(err))
      .save(outPath);
  });
}

async function finalMux(args: {
  silentVideoPath: string;
  audioPath: string;
  srtPath: string;
  outputPath: string;
}): Promise<void> {
  const subtitleFilter =
    `subtitles=${escapeForFilter(args.srtPath)}:force_style='FontName=Noto Sans Tamil,` +
    `FontSize=52,PrimaryColour=&HFFFFFF&,OutlineColour=&H000000&,BorderStyle=3,` +
    `Outline=2,Shadow=0,Alignment=6,MarginV=220'`;

  return new Promise<void>((resolve, reject) => {
    ffmpeg()
      .input(args.silentVideoPath)
      .input(args.audioPath)
      .videoFilters([subtitleFilter])
      .outputOptions([
        '-map 0:v:0',
        '-map 1:a:0',
        '-c:v libx264',
        '-preset medium',
        '-crf 21',
        '-c:a aac',
        '-b:a 192k',
        '-pix_fmt yuv420p',
        '-movflags +faststart',
        '-shortest',
      ])
      .on('end', () => resolve())
      .on('error', (err) => reject(err))
      .save(args.outputPath);
  });
}

function escapeForFilter(p: string): string {
  return p.replace(/\\/g, '\\\\').replace(/:/g, '\\:').replace(/'/g, "\\'");
}
