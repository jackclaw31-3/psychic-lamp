"use client";

import { useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Wand2, Package, Download, RotateCcw, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useStudioStore } from "@/store/use-studio-store";
import { useGeneration } from "@/hooks/use-generation";
import { BACKGROUND_PRESETS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function StudioCanvas() {
  const { selectedProduct, activeJob, backgroundPreset, selectedFormat } = useStudioStore();
  const { start, cancel, canGenerate } = useGeneration();

  const bg = BACKGROUND_PRESETS.find((b) => b.id === backgroundPreset);
  const status = activeJob?.status ?? "idle";
  const isGenerating = status === "generating" || status === "queued";

  const aspectClass = selectedFormat === "instagram_story" || selectedFormat === "tiktok_vertical"
    ? "aspect-[9/16] max-h-[500px]"
    : selectedFormat === "youtube_thumbnail"
    ? "aspect-video"
    : selectedFormat === "instagram_square"
    ? "aspect-square"
    : "aspect-video";

  const handleDownload = useCallback(() => {
    if (!activeJob?.outputUrl) return;
    const a = document.createElement("a");
    a.href = activeJob.outputUrl;
    a.download = `creative-${selectedFormat}.jpg`;
    a.click();
  }, [activeJob?.outputUrl, selectedFormat]);

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 bg-zinc-950 min-w-0">
      {/* Canvas area */}
      <div className={cn("relative rounded-2xl overflow-hidden border border-border shadow-2xl w-full max-w-sm canvas-checkerboard", aspectClass)}>

        {/* Empty state */}
        {status === "idle" && !selectedProduct && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center p-6">
            <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center">
              <Package className="w-7 h-7 text-muted-foreground" />
            </div>
            <div>
              <p className="text-sm font-medium">Select a product</p>
              <p className="text-xs text-muted-foreground mt-0.5">Choose from the Product tab on the left</p>
            </div>
          </div>
        )}

        {/* Product preview (configured but not generated) */}
        {status === "idle" && selectedProduct && (
          <div className="absolute inset-0">
            {bg && (
              <Image src={bg.imageUrl} alt={bg.label} fill className="object-cover opacity-70" sizes="400px" />
            )}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-1/2 h-1/2">
                <Image
                  src={selectedProduct.images[0]?.url ?? ""}
                  alt={selectedProduct.name}
                  fill
                  className="object-contain drop-shadow-2xl"
                  sizes="200px"
                />
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60">
              <p className="text-xs text-white/80 font-medium">{selectedProduct.name}</p>
            </div>
          </div>
        )}

        {/* Generating state */}
        {isGenerating && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-zinc-900/95 p-6">
            <div className="relative w-12 h-12">
              <div className="absolute inset-0 rounded-full bg-violet-500/20 animate-ping" />
              <div className="relative w-12 h-12 rounded-full bg-violet-500/30 flex items-center justify-center">
                <Wand2 className="w-5 h-5 text-violet-400 animate-pulse" />
              </div>
            </div>
            <div className="w-full space-y-2">
              <Progress value={activeJob?.progress ?? 0} className="h-1.5" />
              <p className="text-xs text-center text-muted-foreground animate-pulse">
                {activeJob?.statusMessage ?? "Starting..."}
              </p>
            </div>
            <Button variant="ghost" size="sm" onClick={cancel} className="text-xs">
              Cancel
            </Button>
          </div>
        )}

        {/* Completed state */}
        <AnimatePresence>
          {status === "completed" && activeJob?.outputUrl && (
            <motion.div
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0"
            >
              <Image src={activeJob.outputUrl} alt="Generated creative" fill className="object-cover" sizes="400px" />
              {/* Action overlay */}
              <div className="absolute top-2 right-2 flex gap-1.5">
                <Button size="icon" variant="secondary" className="w-8 h-8 rounded-lg bg-black/50 hover:bg-black/70 border-0" onClick={handleDownload}>
                  <Download className="w-3.5 h-3.5 text-white" />
                </Button>
                <Button size="icon" variant="secondary" className="w-8 h-8 rounded-lg bg-black/50 hover:bg-black/70 border-0" onClick={start}>
                  <RotateCcw className="w-3.5 h-3.5 text-white" />
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Failed state */}
        {status === "failed" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center p-6">
            <AlertCircle className="w-8 h-8 text-destructive" />
            <p className="text-sm font-medium">Generation failed</p>
            <Button variant="gradient" size="sm" onClick={start}>Try again</Button>
          </div>
        )}
      </div>

      {/* Generate button */}
      <div className="mt-6 w-full max-w-sm">
        {!isGenerating ? (
          <Button
            variant="gradient"
            size="lg"
            className="w-full gap-2 text-base"
            disabled={!canGenerate}
            onClick={start}
          >
            <Wand2 className="w-5 h-5" />
            {status === "completed" ? "Regenerate" : "Generate Creative"}
            <span className="ml-auto text-violet-200/70 text-sm font-normal">~2 credits</span>
          </Button>
        ) : null}
        {!canGenerate && !isGenerating && (
          <p className="text-xs text-center text-muted-foreground mt-2">Select a product to generate</p>
        )}
      </div>
    </div>
  );
}
