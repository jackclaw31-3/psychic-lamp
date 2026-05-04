"use client";

import Link from "next/link";
import { ArrowLeft, Download, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LeftPanel } from "@/components/studio/left-panel";
import { StudioCanvas } from "@/components/studio/studio-canvas";
import { RightPanel } from "@/components/studio/right-panel";
import { useStudioStore } from "@/store/use-studio-store";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FORMATS } from "@/lib/constants";
import type { CreativeFormat } from "@/lib/types";

export function StudioLayout() {
  const { selectedFormat, setFormat, activeJob } = useStudioStore();
  const hasOutput = activeJob?.status === "completed" && activeJob.outputUrl;

  return (
    <div className="flex flex-col h-full -m-6">
      {/* Studio topbar */}
      <div className="h-12 border-b border-border bg-card/80 flex items-center gap-3 px-4 shrink-0">
        <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground h-8" asChild>
          <Link href="/dashboard"><ArrowLeft className="w-4 h-4" /> Dashboard</Link>
        </Button>
        <div className="w-px h-4 bg-border mx-1" />
        <Select value={selectedFormat} onValueChange={(v) => setFormat(v as CreativeFormat)}>
          <SelectTrigger className="h-8 w-44 text-xs border-border">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {FORMATS.map((f) => (
              <SelectItem key={f.id} value={f.id} className="text-xs">
                {f.label} ({f.aspectRatio})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="flex-1" />
        {hasOutput && (
          <>
            <Button variant="outline" size="sm" className="h-8 gap-1.5 text-xs">
              <Save className="w-3.5 h-3.5" /> Save to Campaign
            </Button>
            <Button variant="gradient" size="sm" className="h-8 gap-1.5 text-xs">
              <Download className="w-3.5 h-3.5" /> Export All Formats
            </Button>
          </>
        )}
      </div>

      {/* Three-panel layout */}
      <div className="flex flex-1 overflow-hidden">
        <LeftPanel />
        <StudioCanvas />
        <RightPanel />
      </div>
    </div>
  );
}
