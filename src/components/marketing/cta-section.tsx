import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="relative rounded-3xl bg-gradient-to-br from-violet-900/40 via-violet-800/20 to-transparent border border-violet-500/30 p-12 text-center overflow-hidden">
        <div className="absolute inset-0 hero-glow opacity-50" />
        <div className="relative">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to 10x your{" "}
            <span className="gradient-text">creative output?</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Join thousands of e-commerce brands generating stunning product ads with AI.
            Start free — no design skills needed.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button variant="gradient" size="xl" asChild>
              <Link href="/sign-up" className="flex items-center gap-2">
                Start for Free <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button variant="outline" size="xl" asChild>
              <Link href="#pricing">View pricing</Link>
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-4">No credit card required · 50 free generations</p>
        </div>
      </div>
    </section>
  );
}
