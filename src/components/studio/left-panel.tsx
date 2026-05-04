"use client";

import { Package, ImageIcon, FileText, Palette } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useStudioStore } from "@/store/use-studio-store";
import { ProductPickerTab } from "./tabs/product-picker-tab";
import { BackgroundPickerTab } from "./tabs/background-picker-tab";
import { AdCopyTab } from "./tabs/ad-copy-tab";
import { useBrandStore } from "@/store/use-brand-store";

export function LeftPanel() {
  const { prompt, setPrompt } = useStudioStore();
  const { brandKit } = useBrandStore();

  return (
    <div className="w-72 shrink-0 flex flex-col border-r border-border bg-card overflow-hidden">
      <div className="px-4 py-3 border-b border-border">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Generation Controls</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <Tabs defaultValue="product">
          <TabsList className="grid grid-cols-4 w-full h-8 mb-4">
            <TabsTrigger value="product" className="text-xs px-0" title="Product">
              <Package className="w-3.5 h-3.5" />
            </TabsTrigger>
            <TabsTrigger value="background" className="text-xs px-0" title="Background">
              <ImageIcon className="w-3.5 h-3.5" />
            </TabsTrigger>
            <TabsTrigger value="copy" className="text-xs px-0" title="Ad Copy">
              <FileText className="w-3.5 h-3.5" />
            </TabsTrigger>
            <TabsTrigger value="brand" className="text-xs px-0" title="Brand">
              <Palette className="w-3.5 h-3.5" />
            </TabsTrigger>
          </TabsList>

          <TabsContent value="product">
            <p className="text-xs font-medium mb-2">Select Product</p>
            <ProductPickerTab />
          </TabsContent>

          <TabsContent value="background">
            <p className="text-xs font-medium mb-2">Background Style</p>
            <BackgroundPickerTab />
          </TabsContent>

          <TabsContent value="copy">
            <AdCopyTab />
          </TabsContent>

          <TabsContent value="brand">
            <div className="space-y-3">
              <p className="text-xs font-medium">Brand Colors</p>
              <div className="flex flex-wrap gap-1.5">
                {brandKit.colors.map((c) => (
                  <div key={c} className="w-7 h-7 rounded-full border-2 border-border" style={{ backgroundColor: c }} title={c} />
                ))}
              </div>
              <p className="text-xs font-medium">Heading Font</p>
              <p className="text-sm text-muted-foreground">{brandKit.fonts.heading}</p>
              <a href="/brand-kit" className="text-xs text-violet-400 hover:text-violet-300">Edit Brand Kit →</a>
            </div>
          </TabsContent>
        </Tabs>

        {/* Prompt */}
        <div className="space-y-2">
          <Label className="text-xs">Style Prompt (optional)</Label>
          <Textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g. Warm golden hour lighting, minimalist style..."
            className="text-xs resize-none h-20"
          />
        </div>
      </div>
    </div>
  );
}
