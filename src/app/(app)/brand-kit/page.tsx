"use client";

import { useState } from "react";
import { Upload, RotateCcw, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PageHeader } from "@/components/common/page-header";
import { useBrandStore } from "@/store/use-brand-store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const FONTS = ["Inter", "Geist", "Playfair Display", "Montserrat", "Raleway", "Lato", "Poppins", "Open Sans", "DM Sans", "Nunito"];
const PRESET_COLORS = ["#8b5cf6", "#ec4899", "#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#06b6d4", "#f97316", "#84cc16", "#a855f7", "#ffffff", "#000000"];

export default function BrandKitPage() {
  const { brandKit, updateColors, updateFonts, updateBrandVoice, resetToDefaults } = useBrandStore();
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const toggleColor = (c: string) => {
    if (brandKit.colors.includes(c)) {
      updateColors(brandKit.colors.filter((x) => x !== c));
    } else if (brandKit.colors.length < 8) {
      updateColors([...brandKit.colors, c]);
    }
  };

  return (
    <div>
      <PageHeader
        title="Brand Kit"
        description="Set your brand identity — applied to every creative you generate."
        actions={
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-2" onClick={resetToDefaults}>
              <RotateCcw className="w-4 h-4" /> Reset
            </Button>
            <Button variant="gradient" size="sm" className="gap-2" onClick={handleSave}>
              <Save className="w-4 h-4" /> {saved ? "Saved!" : "Save Changes"}
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Logo */}
        <Card>
          <CardHeader><CardTitle className="text-base">Logo</CardTitle></CardHeader>
          <CardContent>
            <div className="border-2 border-dashed border-border rounded-xl p-8 flex flex-col items-center justify-center gap-3 hover:border-violet-500/40 transition-colors cursor-pointer">
              <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
                <Upload className="w-5 h-5 text-muted-foreground" />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium">Upload your logo</p>
                <p className="text-xs text-muted-foreground">PNG, SVG up to 2MB</p>
              </div>
              <Button variant="outline" size="sm">Browse files</Button>
            </div>
          </CardContent>
        </Card>

        {/* Color Palette */}
        <Card>
          <CardHeader><CardTitle className="text-base">Color Palette</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-xs text-muted-foreground mb-2">Your brand colors ({brandKit.colors.length}/8)</p>
              <div className="flex flex-wrap gap-2">
                {brandKit.colors.map((c) => (
                  <button key={c} onClick={() => toggleColor(c)} title="Click to remove"
                    className="w-9 h-9 rounded-full border-2 border-white/20 hover:scale-110 transition-transform ring-2 ring-violet-500 ring-offset-2 ring-offset-background"
                    style={{ backgroundColor: c }} />
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-2">Click to add colors</p>
              <div className="flex flex-wrap gap-2">
                {PRESET_COLORS.filter((c) => !brandKit.colors.includes(c)).map((c) => (
                  <button key={c} onClick={() => toggleColor(c)} title={c}
                    className="w-8 h-8 rounded-full border-2 border-border hover:scale-110 transition-transform"
                    style={{ backgroundColor: c }} />
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Typography */}
        <Card>
          <CardHeader><CardTitle className="text-base">Typography</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="text-xs mb-2 block">Heading Font</Label>
              <div className="flex flex-wrap gap-2">
                {FONTS.map((f) => (
                  <button key={f} onClick={() => updateFonts({ ...brandKit.fonts, heading: f })}
                    className={`px-3 py-1.5 rounded-lg border text-sm transition-all ${brandKit.fonts.heading === f ? "border-violet-500 bg-violet-500/10 text-violet-400" : "border-border bg-card hover:border-violet-500/40"}`}>
                    {f}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <Label className="text-xs mb-2 block">Body Font</Label>
              <div className="flex flex-wrap gap-2">
                {FONTS.map((f) => (
                  <button key={f} onClick={() => updateFonts({ ...brandKit.fonts, body: f })}
                    className={`px-3 py-1.5 rounded-lg border text-sm transition-all ${brandKit.fonts.body === f ? "border-violet-500 bg-violet-500/10 text-violet-400" : "border-border bg-card hover:border-violet-500/40"}`}>
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Brand Voice */}
        <Card>
          <CardHeader><CardTitle className="text-base">Brand Voice</CardTitle></CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground mb-3">Used to tailor AI-generated ad copy to your brand&apos;s tone.</p>
            <Textarea
              value={brandKit.brandVoice}
              onChange={(e) => updateBrandVoice(e.target.value)}
              placeholder="Describe your brand's personality and tone..."
              className="resize-none h-36"
            />
            <div className="flex gap-2 mt-3">
              {["Professional", "Playful", "Bold", "Minimal", "Luxury"].map((tone) => (
                <button key={tone} onClick={() => updateBrandVoice(`${tone} tone: confident, direct, and brand-focused.`)}
                  className="px-2.5 py-1 text-xs rounded-full border border-border bg-muted hover:border-violet-500/40 hover:bg-violet-500/5 transition-colors">
                  {tone}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
