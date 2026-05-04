"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const DEMO_IMAGES = [
  { url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=85", label: "Watch • Instagram Post" },
  { url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=85", label: "Sneakers • TikTok Ad" },
  { url: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=85", label: "Serum • Story Ad" },
  { url: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=85", label: "Earbuds • Facebook Feed" },
];

export function HeroSection() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((i) => (i + 1) % DEMO_IMAGES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background */}
      <div className="absolute inset-0 hero-glow" />
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl animate-gradient-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-600/8 rounded-full blur-3xl animate-gradient-pulse [animation-delay:1.5s]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: Copy */}
        <div className="text-center lg:text-left">
          <Badge variant="violet" className="mb-6 inline-flex items-center gap-1.5">
            <Sparkles className="w-3 h-3" />
            Powered by Fal.ai FLUX & Kling Video
          </Badge>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-6">
            Create{" "}
            <span className="gradient-text">Scroll-Stopping</span>
            <br />
            Product Ads in Seconds
          </h1>

          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
            The AI creative studio built for e-commerce. Generate lifestyle images, video ads, and ad copy — across every format, on-brand, every time.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-10">
            <Button variant="gradient" size="xl" asChild>
              <Link href="/sign-up" className="flex items-center gap-2">
                Start for Free <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button variant="outline" size="xl" className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-violet-500/20 flex items-center justify-center">
                <Play className="w-2.5 h-2.5 fill-violet-400 text-violet-400" />
              </div>
              Watch Demo
            </Button>
          </div>

          <div className="flex items-center gap-6 justify-center lg:justify-start text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
              No credit card required
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
              50 free generations
            </span>
          </div>
        </div>

        {/* Right: Animated product preview */}
        <div className="relative flex items-center justify-center">
          <div className="relative w-full max-w-sm">
            {/* Phone mockup */}
            <div className="relative bg-zinc-900 rounded-3xl border border-zinc-700 shadow-2xl shadow-violet-500/10 overflow-hidden aspect-[9/16] max-h-[500px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentImage}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={DEMO_IMAGES[currentImage].url}
                    alt={DEMO_IMAGES[currentImage].label}
                    fill
                    className="object-cover"
                    sizes="400px"
                    priority
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-black/50 backdrop-blur-sm rounded-xl p-3 border border-white/10">
                      <div className="flex items-center gap-2 mb-1.5">
                        <div className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-pulse" />
                        <span className="text-xs text-violet-400 font-medium">AI Generated</span>
                      </div>
                      <p className="text-xs text-white font-medium">{DEMO_IMAGES[currentImage].label}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Floating badges */}
            <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 3, repeat: Infinity }}
              className="absolute -left-8 top-1/4 bg-zinc-900 border border-border rounded-xl p-3 shadow-lg">
              <div className="text-xs font-medium text-emerald-400">+340% Engagement</div>
              <div className="text-[10px] text-muted-foreground">vs manual creatives</div>
            </motion.div>

            <motion.div animate={{ y: [0, 5, 0] }} transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
              className="absolute -right-4 top-1/2 bg-zinc-900 border border-border rounded-xl p-3 shadow-lg">
              <div className="text-xs font-medium text-violet-400">20 min</div>
              <div className="text-[10px] text-muted-foreground">vs 3 days design</div>
            </motion.div>

            {/* Image dots */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5">
              {DEMO_IMAGES.map((_, i) => (
                <button key={i} onClick={() => setCurrentImage(i)}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${i === currentImage ? "bg-violet-400 w-3" : "bg-zinc-600"}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
