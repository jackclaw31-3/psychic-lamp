import { create } from "zustand";
import type { Product, CreativeFormat, CreativeMode, GenerationJob, Creative } from "@/lib/types";

interface StudioState {
  selectedProduct: Product | null;
  selectedFormat: CreativeFormat;
  selectedMode: CreativeMode;
  prompt: string;
  backgroundPreset: string;
  adCopyEnabled: boolean;
  adCopyText: string;
  activeJob: GenerationJob | null;
  generationHistory: Creative[];
  abortController: AbortController | null;

  setProduct: (product: Product | null) => void;
  setFormat: (format: CreativeFormat) => void;
  setMode: (mode: CreativeMode) => void;
  setPrompt: (prompt: string) => void;
  setBackgroundPreset: (preset: string) => void;
  setAdCopyEnabled: (enabled: boolean) => void;
  setAdCopyText: (text: string) => void;
  setActiveJob: (job: GenerationJob | null) => void;
  updateJobProgress: (progress: number, message: string) => void;
  completeJob: (outputUrl: string) => void;
  failJob: () => void;
  cancelJob: () => void;
  addToHistory: (creative: Creative) => void;
  clearHistory: () => void;
}

export const useStudioStore = create<StudioState>((set, get) => ({
  selectedProduct: null,
  selectedFormat: "instagram_square",
  selectedMode: "image",
  prompt: "",
  backgroundPreset: "lifestyle_outdoor",
  adCopyEnabled: false,
  adCopyText: "",
  activeJob: null,
  generationHistory: [],
  abortController: null,

  setProduct: (product) => set({ selectedProduct: product }),
  setFormat: (format) => set({ selectedFormat: format }),
  setMode: (mode) => set({ selectedMode: mode }),
  setPrompt: (prompt) => set({ prompt }),
  setBackgroundPreset: (backgroundPreset) => set({ backgroundPreset }),
  setAdCopyEnabled: (adCopyEnabled) => set({ adCopyEnabled }),
  setAdCopyText: (adCopyText) => set({ adCopyText }),
  setActiveJob: (activeJob) => set({ activeJob }),

  updateJobProgress: (progress, statusMessage) =>
    set((state) => ({
      activeJob: state.activeJob ? { ...state.activeJob, progress, statusMessage, status: "generating" } : null,
    })),

  completeJob: (outputUrl) =>
    set((state) => ({
      activeJob: state.activeJob ? { ...state.activeJob, status: "completed", progress: 100, outputUrl } : null,
    })),

  failJob: () =>
    set((state) => ({
      activeJob: state.activeJob ? { ...state.activeJob, status: "failed" } : null,
    })),

  cancelJob: () => {
    const { abortController } = get();
    abortController?.abort();
    set({ activeJob: null, abortController: null });
  },

  addToHistory: (creative) =>
    set((state) => ({
      generationHistory: [creative, ...state.generationHistory].slice(0, 20),
    })),

  clearHistory: () => set({ generationHistory: [] }),
}));
