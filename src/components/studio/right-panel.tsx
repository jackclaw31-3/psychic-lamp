"use client";

import Image from "next/image";
import { Download, Clock } from "lucide-react";
import { FormatSelector } from "./format-selector";
import { useStudioStore } from "@/store/use-studio-store";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

export function RightPanel() {
  const { selectedFormat, setFormat, generationHistory } = useStudioStore();

  return (
    <div className="w-64 shrink-0 flex flex-col border-l border-border bg-card overflow-hidden">
      {/* Format selector */}
      <div className="p-4 border-b border-border">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Output Format</p>
        <FormatSelector selected={selectedFormat} onChange={setFormat} compact />
      </div>

      {/* Generation history */}
      <div className="flex-1 flex flex-col overflow-hidden p-4">
        <div className="flex items-center gap-2 mb-3">
          <Clock className="w-3.5 h-3.5 text-muted-foreground" />
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">History</p>
        </div>
        {generationHistory.length === 0 ? (
          <p className="text-xs text-muted-foreground text-center py-6">
            Generated creatives will appear here
          </p>
        ) : (
          <ScrollArea className="flex-1">
            <div className="space-y-2 pr-2">
              {generationHistory.map((c) => (
                <div key={c.id} className="group relative rounded-xl overflow-hidden border border-border aspect-video bg-muted">
                  <Image src={c.thumbnailUrl} alt={c.productName} fill className="object-cover" sizes="220px" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors" />
                  <div className="absolute inset-x-2 bottom-2 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                    <Badge variant="violet" className="text-[10px] px-1.5 py-0">
                      {c.format.split("_")[0]}
                    </Badge>
                    <a href={c.outputUrl} download className="w-6 h-6 bg-black/50 rounded-full flex items-center justify-center">
                      <Download className="w-3 h-3 text-white" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        )}
      </div>
    </div>
  );
}
