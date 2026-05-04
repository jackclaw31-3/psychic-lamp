import type { CreativeFormat, CreativeMode, GenerationJob } from "./types";
import { GENERATION_STATUS_MESSAGES, MOCK_GENERATION_DELAY_MS, FORMAT_OUTPUT_IMAGES } from "./constants";
import { sleep } from "./utils";

export async function simulateGeneration(
  jobId: string,
  format: CreativeFormat,
  onProgress: (progress: number, message: string) => void,
  signal?: AbortSignal
): Promise<string> {
  const steps = GENERATION_STATUS_MESSAGES.length;
  const stepDuration = MOCK_GENERATION_DELAY_MS / steps;

  for (let i = 0; i < steps; i++) {
    if (signal?.aborted) throw new Error("Generation cancelled");
    await sleep(stepDuration);
    const progress = Math.round(((i + 1) / steps) * 100);
    onProgress(progress, GENERATION_STATUS_MESSAGES[i]);
  }

  return FORMAT_OUTPUT_IMAGES[format];
}

export function createInitialJob(format: CreativeFormat, mode: CreativeMode): GenerationJob {
  return {
    id: `job_${Date.now()}`,
    status: "queued",
    progress: 0,
    statusMessage: "Starting generation...",
    outputUrl: null,
    format,
    mode,
  };
}
