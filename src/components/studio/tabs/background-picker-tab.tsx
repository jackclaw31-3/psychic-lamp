"use client";

import { useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { BACKGROUND_PRESETS } from "@/lib/constants";
import { useStudioStore } from "@/store/use-studio-store";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Lifestyle", "Studio", "Minimal", "Seasonal"];

export function BackgroundPickerTab() {
  const { backgroundPreset, setBackgroundPreset } = useStudioStore();
  const [cat, setCat] = useState("All");

  const filtered = cat === "All" ? BACKGROUND_PRESETS : BACKGROUND_PRESETS.filter((b) => b.category === cat);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-1.5 flex-wrap">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={cn(
              "px-2.5 py-1 rounded-full text-xs font-medium transition-colors",
              cat === c ? "bg-violet-500 text-white" : "bg-muted text-muted-foreground hover:bg-muted/80"
            )}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2 max-h-64 overflow-y-auto pr-1">
        {filtered.map((bg) => {
          const isSelected = backgroundPreset === bg.id;
          return (
            <button
              key={bg.id}
              onClick={() => setBackgroundPreset(bg.id)}
              className={cn(
                "relative aspect-square rounded-lg overflow-hidden border-2 transition-all",
                isSelected ? "border-violet-500" : "border-transparent hover:border-violet-500/40"
              )}
            >
              <Image src={bg.imageUrl} alt={bg.label} fill className="object-cover" sizes="80px" />
              {isSelected && (
                <div className="absolute inset-0 bg-violet-500/20 flex items-center justify-center">
                  <div className="w-5 h-5 rounded-full bg-violet-500 flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                </div>
              )}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/60 p-1.5">
                <p className="text-[9px] text-white font-medium leading-tight">{bg.label}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
