"use client";

import { FORMATS } from "@/lib/constants";
import type { CreativeFormat } from "@/lib/types";
import { cn } from "@/lib/utils";

interface FormatSelectorProps {
  selected: CreativeFormat;
  onChange: (f: CreativeFormat) => void;
  compact?: boolean;
}

export function FormatSelector({ selected, onChange, compact }: FormatSelectorProps) {
  return (
    <div className={cn("grid gap-2", compact ? "grid-cols-3" : "grid-cols-2")}>
      {FORMATS.map((f) => {
        const isActive = selected === f.id;
        const w = f.aspectRatio === "9:16" ? 9 : f.aspectRatio === "1:1" ? 10 : f.aspectRatio === "16:9" ? 16 : 12;
        const h = f.aspectRatio === "9:16" ? 16 : f.aspectRatio === "1:1" ? 10 : f.aspectRatio === "16:9" ? 9 : 6.3;
        const scale = compact ? 20 : 24;

        return (
          <button
            key={f.id}
            onClick={() => onChange(f.id)}
            className={cn(
              "flex flex-col items-center gap-1.5 p-2 rounded-xl border transition-all",
              isActive
                ? "border-violet-500 bg-violet-500/10"
                : "border-border bg-card hover:border-violet-500/40 hover:bg-violet-500/5"
            )}
          >
            <div className="flex items-center justify-center" style={{ width: `${scale * 1.5}px`, height: `${scale}px` }}>
              <div
                className={cn("rounded border-2 transition-colors", isActive ? "border-violet-400" : "border-muted-foreground/30")}
                style={{
                  width: `${(w / Math.max(w, h)) * scale * 1.5}px`,
                  height: `${(h / Math.max(w, h)) * scale}px`,
                }}
              />
            </div>
            <div className="text-center">
              <p className={cn("text-[10px] font-medium leading-tight", isActive ? "text-violet-400" : "text-foreground")}>
                {f.platform}
              </p>
              <p className="text-[9px] text-muted-foreground">{f.aspectRatio}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
