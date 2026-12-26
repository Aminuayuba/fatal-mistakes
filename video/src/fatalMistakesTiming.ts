import { Input, MP3, UrlSource } from "mediabunny";
import { staticFile } from "remotion";

export const narrationFiles = Array.from(
  { length: 8 },
  (_, index) => `0${index + 1}.mp3`,
);

export async function getSectionTiming(fps: number) {
  const durations = await Promise.all(
    narrationFiles.map(async (file) => {
      const input = new Input({
        formats: [MP3],
        source: new UrlSource(staticFile(file)),
      });
      try {
        const seconds = await input.computeDuration();
        if (!Number.isFinite(seconds) || seconds <= 0) {
          throw new Error(`Invalid audio duration for ${file}`);
        }
        return seconds;
      } finally {
        input.dispose();
      }
    }),
  );

  let durationInFrames = 0;
  const sections = durations.map((seconds, index) => {
    const from = durationInFrames;
    // Round each track up so the last syllable is never trimmed.
    const frames = Math.ceil(seconds * fps);
    durationInFrames += frames;
    return { file: narrationFiles[index], from, durationInFrames: frames };
  });
  return { sections, durationInFrames };
}
