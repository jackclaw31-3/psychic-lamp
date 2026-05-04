"use client";

import { useCallback } from "react";
import { useStudioStore } from "@/store/use-studio-store";
import { simulateGeneration, createInitialJob } from "@/lib/mock-generation";
import type { Creative } from "@/lib/types";

export function useGeneration() {
  const {
    selectedProduct,
    selectedFormat,
    selectedMode,
    prompt,
    backgroundPreset,
    adCopyEnabled,
    adCopyText,
    setActiveJob,
    updateJobProgress,
    completeJob,
    failJob,
    cancelJob,
    addToHistory,
  } = useStudioStore();

  const canGenerate = !!selectedProduct;

  const start = useCallback(async () => {
    if (!selectedProduct) return;

    const job = createInitialJob(selectedFormat, selectedMode);
    const abortController = new AbortController();

    useStudioStore.setState({ abortController });
    setActiveJob(job);

    try {
      const outputUrl = await simulateGeneration(
        job.id,
        selectedFormat,
        updateJobProgress,
        abortController.signal
      );

      completeJob(outputUrl);

      const creative: Creative = {
        id: `c_${Date.now()}`,
        productId: selectedProduct.id,
        productName: selectedProduct.name,
        format: selectedFormat,
        mode: selectedMode,
        prompt: prompt || `${selectedProduct.name} product creative`,
        backgroundPreset,
        status: "completed",
        outputUrl,
        thumbnailUrl: outputUrl,
        adCopy: adCopyEnabled ? adCopyText : undefined,
        createdAt: new Date().toISOString(),
      };

      addToHistory(creative);
    } catch (err) {
      if ((err as Error).message === "Generation cancelled") return;
      failJob();
    }
  }, [selectedProduct, selectedFormat, selectedMode, prompt, backgroundPreset, adCopyEnabled, adCopyText, setActiveJob, updateJobProgress, completeJob, failJob, addToHistory]);

  return { start, cancel: cancelJob, canGenerate };
}
