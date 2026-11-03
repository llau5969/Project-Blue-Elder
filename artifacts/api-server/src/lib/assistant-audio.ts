import { spawn } from 'node:child_process';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const formats: Record<string, string> = {
  'audio/webm': 'webm', 'audio/mp4': 'm4a', 'audio/x-m4a': 'm4a',
  'audio/m4a': 'm4a', 'audio/aac': 'aac', 'audio/wav': 'wav',
  'audio/x-wav': 'wav', 'audio/mpeg': 'mp3', 'audio/ogg': 'ogg',
};
export class RecordingError extends Error {}

/** Ephemeral conversion for the audio model; input/output are never persisted. */
export async function recordingToWav(base64: string, mime: string): Promise<string> {
  const extension = formats[mime.toLowerCase().split(';')[0]!.trim()];
  if (!extension || !/^[A-Za-z0-9+/]+={0,2}$/.test(base64)) throw new RecordingError('Unsupported recording');
  const input = Buffer.from(base64, 'base64');
  if (input.byteLength < 128 || input.byteLength > 2_250_000) throw new RecordingError('Recording size is invalid');
  const directory = await mkdtemp(join(tmpdir(), 'blue-neighbor-audio-'));
  try {
    const file = join(directory, `question.${extension}`);
    await writeFile(file, input);
    const wav = await new Promise<Buffer>((resolve, reject) => {
      const child = spawn('ffmpeg', [
        '-nostdin', '-hide_banner', '-loglevel', 'error', '-i', file,
        '-t', '21', '-vn', '-ac', '1', '-ar', '16000', '-f', 'wav', 'pipe:1',
      ], { stdio: ['ignore', 'pipe', 'ignore'] });
      const chunks: Buffer[] = [];
      let size = 0;
      const timer = setTimeout(() => { child.kill('SIGKILL'); reject(new RecordingError('Recording conversion timed out')); }, 10000);
      child.stdout.on('data', (chunk: Buffer) => {
        size += chunk.length;
        if (size > 750_000) { child.kill('SIGKILL'); reject(new RecordingError('Recording is too long')); }
        else chunks.push(chunk);
      });
      child.on('error', () => { clearTimeout(timer); reject(new Error('Audio conversion unavailable')); });
      child.on('close', (code) => {
        clearTimeout(timer);
        if (code !== 0 || size < 3200) reject(new RecordingError('Recording could not be read'));
        else resolve(Buffer.concat(chunks));
      });
    });
    return wav.toString('base64');
  } finally {
    await rm(directory, { force: true, recursive: true });
  }
}
