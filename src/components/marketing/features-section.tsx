import { Video, FileText, Palette, Download, Zap, Image as ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const FEATURES = [
  {
    icon: ImageIcon,
    title: "AI Image Generation",
    description: "Turn product photos into stunning lifestyle shots, studio imagery, and ad creatives — no photographer needed.",
    className: "md:col-span-2",
    highlight: true,
  },
  {
    icon: Video,
    title: "AI Video Ads",
    description: "Generate short-form video ads for TikTok, Reels, and Stories using Kling AI video models.",
    className: "md:col-span-1",
  },
  {
    icon: FileText,
    title: "Ad Copy & Captions",
    description: "AI-written headlines, descriptions, and CTAs tailored to your product and target platform.",
    className: "md:col-span-1",
  },
  {
    icon: Palette,
    title: "Brand Kit",
    description: "Set your colors, fonts, and logo once. Every creative is automatically on-brand.",
    className: "md:col-span-1",
  },
  {
    icon: Download,
    title: "Multi-Format Export",
    description: "One click exports to Instagram, TikTok, Facebook, Google Display, and YouTube — all pixel-perfect.",
    className: "md:col-span-2",
    highlight: true,
  },
  {
    icon: Zap,
    title: "One-Click Sync",
    description: "Pull products directly from your Shopify or WooCommerce store. No manual uploading.",
    className: "md:col-span-1",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <p className="text-sm font-medium text-violet-400 mb-3 tracking-wider uppercase">Everything you need</p>
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          The complete creative stack<br />
          <span className="gradient-text">for e-commerce brands</span>
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Stop juggling Photoshop, Canva, and freelancers. Generate every creative asset you need in one AI-powered studio.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {FEATURES.map((f) => (
          <div
            key={f.title}
            className={cn(
              "group rounded-2xl border border-border bg-card p-6 hover:border-violet-500/40 transition-all duration-300",
              f.highlight && "bg-gradient-to-br from-violet-500/5 to-transparent border-violet-500/20",
              f.className
            )}
          >
            <div className="w-10 h-10 rounded-xl bg-violet-500/15 flex items-center justify-center mb-4 group-hover:bg-violet-500/25 transition-colors">
              <f.icon className="w-5 h-5 text-violet-400" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">{f.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
