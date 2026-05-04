"use client";

import { Sparkles } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useStudioStore } from "@/store/use-studio-store";

const SAMPLE_COPIES = [
  "✨ Limited time offer — shop now before it's gone!",
  "🔥 The product everyone's talking about. Get yours today.",
  "💎 Premium quality, unbeatable price. See why thousands love it.",
];

export function AdCopyTab() {
  const { adCopyEnabled, setAdCopyEnabled, adCopyText, setAdCopyText } = useStudioStore();

  const randomize = () => {
    setAdCopyText(SAMPLE_COPIES[Math.floor(Math.random() * SAMPLE_COPIES.length)]);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <Label htmlFor="ad-copy-toggle" className="text-sm">Overlay ad copy</Label>
        <Switch id="ad-copy-toggle" checked={adCopyEnabled} onCheckedChange={setAdCopyEnabled} />
      </div>

      {adCopyEnabled && (
        <div className="space-y-2">
          <Textarea
            value={adCopyText}
            onChange={(e) => setAdCopyText(e.target.value)}
            placeholder="Write your ad copy here..."
            className="text-sm resize-none h-24"
          />
          <Button variant="outline" size="sm" className="w-full gap-2" onClick={randomize}>
            <Sparkles className="w-3.5 h-3.5 text-violet-400" />
            AI Generate Copy
          </Button>
          <p className="text-xs text-muted-foreground">
            Add FAL_KEY + Claude API key to enable real AI copy generation.
          </p>
        </div>
      )}

      {!adCopyEnabled && (
        <p className="text-xs text-muted-foreground">
          Enable to overlay marketing text on your creative.
        </p>
      )}
    </div>
  );
}
