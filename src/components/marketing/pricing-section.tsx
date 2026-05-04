import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PLANS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function PricingSection() {
  return (
    <section id="pricing" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <p className="text-sm font-medium text-violet-400 mb-3 tracking-wider uppercase">Simple pricing</p>
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          Start free, scale as you grow
        </h2>
        <p className="text-muted-foreground max-w-lg mx-auto">
          All plans include a 14-day free trial. No credit card required to get started.
          Need more? Top up credits anytime.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {PLANS.map((plan) => (
          <div
            key={plan.id}
            className={cn(
              "relative rounded-2xl border p-8 flex flex-col",
              plan.highlighted
                ? "border-violet-500/50 bg-gradient-to-b from-violet-500/10 to-transparent shadow-lg shadow-violet-500/10"
                : "border-border bg-card"
            )}
          >
            {plan.highlighted && (
              <Badge variant="violet" className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap">
                Most Popular
              </Badge>
            )}

            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-1">{plan.name}</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold">${plan.price}</span>
                <span className="text-muted-foreground">/mo</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                {plan.credits.toLocaleString()} credits · {plan.seats} {plan.seats === 1 ? "seat" : "seats"}
              </p>
            </div>

            <ul className="space-y-3 flex-1 mb-8">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm">
                  <Check className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />
                  <span className="text-muted-foreground">{f}</span>
                </li>
              ))}
            </ul>

            <Button
              variant={plan.highlighted ? "gradient" : "outline"}
              className="w-full"
              asChild
            >
              <Link href={`/sign-up?plan=${plan.id}`}>
                Get started with {plan.name}
              </Link>
            </Button>
          </div>
        ))}
      </div>

      <div className="text-center">
        <p className="text-sm text-muted-foreground">
          Need more credits?{" "}
          <span className="text-violet-400">Top up anytime — $10 = 200 credits</span>
        </p>
      </div>
    </section>
  );
}
