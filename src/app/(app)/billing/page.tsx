import { Check, CreditCard, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { PageHeader } from "@/components/common/page-header";
import { PLANS } from "@/lib/constants";
import { MOCK_DASHBOARD_STATS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const metadata = { title: "Billing — CreativeForge" };

const MOCK_INVOICES = [
  { id: "inv1", date: "Apr 1, 2024", amount: "$79.00", status: "Paid", plan: "Pro" },
  { id: "inv2", date: "Mar 1, 2024", amount: "$79.00", status: "Paid", plan: "Pro" },
  { id: "inv3", date: "Feb 1, 2024", amount: "$29.00", status: "Paid", plan: "Starter" },
  { id: "inv4", date: "Jan 1, 2024", amount: "$29.00", status: "Paid", plan: "Starter" },
];

export default function BillingPage() {
  const { creditsRemaining, creditsTotal } = MOCK_DASHBOARD_STATS;
  const pct = Math.round((creditsRemaining / creditsTotal) * 100);

  return (
    <div>
      <PageHeader title="Billing" description="Manage your subscription and credits." />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Current plan */}
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle className="text-base">Current Plan</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl font-bold">Pro Plan</span>
                  <Badge variant="violet">Active</Badge>
                </div>
                <p className="text-sm text-muted-foreground">$79/month · Renews May 1, 2024</p>
              </div>
              <Button variant="outline" size="sm">Change Plan</Button>
            </div>
            <div>
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-muted-foreground">Credits used this month</span>
                <span className="font-medium">{creditsTotal - creditsRemaining} / {creditsTotal}</span>
              </div>
              <Progress value={100 - pct} className="h-2" />
              <p className="text-xs text-muted-foreground mt-1">{creditsRemaining} credits remaining</p>
            </div>
          </CardContent>
        </Card>

        {/* Top up credits */}
        <Card>
          <CardHeader><CardTitle className="text-base flex items-center gap-2"><Zap className="w-4 h-4 text-yellow-400" /> Top Up Credits</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {[{ credits: 200, price: 10 }, { credits: 500, price: 22 }, { credits: 1000, price: 40 }].map((o) => (
              <button key={o.credits}
                className="w-full flex items-center justify-between p-3 rounded-xl border border-border hover:border-violet-500/40 hover:bg-violet-500/5 transition-all">
                <span className="text-sm font-medium">{o.credits} credits</span>
                <span className="text-sm text-muted-foreground">${o.price}</span>
              </button>
            ))}
            <Button variant="gradient" className="w-full">Buy Credits</Button>
          </CardContent>
        </Card>
      </div>

      {/* Plan comparison */}
      <div className="mb-8">
        <h3 className="font-semibold mb-4">Available Plans</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PLANS.map((plan) => (
            <div key={plan.id} className={cn("rounded-2xl border p-6 relative", plan.highlighted ? "border-violet-500/50 bg-violet-500/5" : "border-border bg-card")}>
              {plan.highlighted && <Badge variant="violet" className="absolute -top-3 left-4">Current Plan</Badge>}
              <div className="mb-4">
                <h4 className="font-semibold mb-0.5">{plan.name}</h4>
                <span className="text-2xl font-bold">${plan.price}</span>
                <span className="text-muted-foreground text-sm">/mo</span>
              </div>
              <ul className="space-y-2 mb-5">
                {plan.features.slice(0, 4).map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Check className="w-3.5 h-3.5 text-violet-400 shrink-0" />{f}
                  </li>
                ))}
              </ul>
              <Button variant={plan.highlighted ? "gradient" : "outline"} size="sm" className="w-full">
                {plan.highlighted ? "Current Plan" : `Switch to ${plan.name}`}
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Payment method & invoices */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle className="text-base flex items-center gap-2"><CreditCard className="w-4 h-4" />Payment Method</CardTitle></CardHeader>
          <CardContent>
            <div className="flex items-center justify-between p-3 rounded-xl border border-border bg-muted/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-7 bg-gradient-to-r from-blue-600 to-blue-400 rounded flex items-center justify-center text-[10px] font-bold text-white">VISA</div>
                <div>
                  <p className="text-sm font-medium">•••• •••• •••• 4242</p>
                  <p className="text-xs text-muted-foreground">Expires 12/27</p>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="text-xs">Update</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Invoice History</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-2">
              {MOCK_INVOICES.map((inv) => (
                <div key={inv.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <div>
                    <p className="text-sm font-medium">{inv.plan} Plan</p>
                    <p className="text-xs text-muted-foreground">{inv.date}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="green" className="text-[10px]">{inv.status}</Badge>
                    <span className="text-sm font-medium">{inv.amount}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
