import { Upload, Wand2, Download } from "lucide-react";

const STEPS = [
  {
    step: "01",
    icon: Upload,
    title: "Upload Your Product",
    description: "Drop in your product photo. We'll automatically remove the background and prep it for generation.",
  },
  {
    step: "02",
    icon: Wand2,
    title: "Choose Style & Format",
    description: "Pick a background, set the format (Instagram, TikTok, Google…), and add your brand kit. Hit generate.",
  },
  {
    step: "03",
    icon: Download,
    title: "Download & Publish",
    description: "Get production-ready creatives in seconds. Export to all formats, or push directly to your ad accounts.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 bg-zinc-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-violet-400 mb-3 tracking-wider uppercase">Simple workflow</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            From product to publish-ready ad
            <br />
            <span className="gradient-text">in under 60 seconds</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector line (desktop) */}
          <div className="hidden md:block absolute top-12 left-[calc(16.67%+2rem)] right-[calc(16.67%+2rem)] h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />

          {STEPS.map((s) => (
            <div key={s.step} className="flex flex-col items-center text-center">
              <div className="relative mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600/20 to-violet-500/10 border border-violet-500/30 flex items-center justify-center">
                  <s.icon className="w-6 h-6 text-violet-400" />
                </div>
                <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-violet-600 text-[10px] font-bold text-white flex items-center justify-center">
                  {s.step.slice(-1)}
                </span>
              </div>
              <h3 className="font-semibold text-foreground mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
