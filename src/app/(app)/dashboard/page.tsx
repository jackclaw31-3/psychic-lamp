import Link from "next/link";
import Image from "next/image";
import {
  Sparkles, Package, Megaphone, Download, CreditCard,
  TrendingUp, Wand2, Plus, ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/common/page-header";
import { MOCK_DASHBOARD_STATS, MOCK_CREATIVES, MOCK_CAMPAIGNS } from "@/lib/mock-data";
import { formatNumber } from "@/lib/utils";

export const metadata = { title: "Dashboard — CreativeForge" };

const STAT_CARDS = [
  { label: "Creatives Generated", value: MOCK_DASHBOARD_STATS.totalCreatives, change: MOCK_DASHBOARD_STATS.creativesChange, icon: Sparkles, color: "violet" },
  { label: "Active Campaigns", value: MOCK_DASHBOARD_STATS.activeCampaigns, change: MOCK_DASHBOARD_STATS.campaignsChange, icon: Megaphone, color: "blue" },
  { label: "Total Downloads", value: MOCK_DASHBOARD_STATS.totalDownloads, change: MOCK_DASHBOARD_STATS.downloadsChange, icon: Download, color: "green" },
  { label: "Credits Remaining", value: `${MOCK_DASHBOARD_STATS.creditsRemaining}/${MOCK_DASHBOARD_STATS.creditsTotal}`, icon: CreditCard, color: "yellow" },
];

const QUICK_ACTIONS = [
  { label: "New Creative", description: "Generate AI creative", href: "/studio", icon: Wand2, gradient: "from-violet-600 to-violet-500" },
  { label: "Upload Product", description: "Add to your catalog", href: "/products", icon: Package, gradient: "from-blue-600 to-blue-500" },
  { label: "New Campaign", description: "Group your creatives", href: "/campaigns", icon: Megaphone, gradient: "from-pink-600 to-pink-500" },
  { label: "Browse Templates", description: "Start from a template", href: "/templates", icon: Sparkles, gradient: "from-emerald-600 to-emerald-500" },
];

const STATUS_COLOR: Record<string, string> = {
  active: "green",
  draft: "yellow",
  scheduled: "blue",
  paused: "outline",
};

export default function DashboardPage() {
  const recentCreatives = MOCK_CREATIVES.slice(0, 6);

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Welcome back — here's your creative overview."
        actions={
          <Button variant="gradient" size="sm" asChild>
            <Link href="/studio" className="flex items-center gap-2">
              <Plus className="w-4 h-4" /> New Creative
            </Link>
          </Button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {STAT_CARDS.map((s) => (
          <Card key={s.label} className="border-border">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-3">
                <p className="text-sm text-muted-foreground">{s.label}</p>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  s.color === "violet" ? "bg-violet-500/15" :
                  s.color === "blue" ? "bg-blue-500/15" :
                  s.color === "green" ? "bg-emerald-500/15" : "bg-yellow-500/15"
                }`}>
                  <s.icon className={`w-4 h-4 ${
                    s.color === "violet" ? "text-violet-400" :
                    s.color === "blue" ? "text-blue-400" :
                    s.color === "green" ? "text-emerald-400" : "text-yellow-400"
                  }`} />
                </div>
              </div>
              <p className="text-2xl font-bold">{typeof s.value === "number" ? formatNumber(s.value) : s.value}</p>
              {s.change && (
                <p className="text-xs text-emerald-400 mt-1 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />{s.change}
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Creatives */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Recent Creatives</h3>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/campaigns" className="flex items-center gap-1 text-muted-foreground">
                View all <ArrowRight className="w-3 h-3" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {recentCreatives.map((c) => (
              <Link key={c.id} href="/studio" className="group relative aspect-square rounded-xl overflow-hidden border border-border bg-muted">
                <Image src={c.thumbnailUrl} alt={c.productName} fill className="object-cover group-hover:scale-105 transition-transform duration-300" sizes="200px" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-200" />
                <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Badge variant="violet" className="text-[10px]">{c.format.replace(/_/g, " ")}</Badge>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Actions + Campaigns */}
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold mb-3">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-2">
              {QUICK_ACTIONS.map((a) => (
                <Link
                  key={a.label}
                  href={a.href}
                  className="group flex flex-col items-center justify-center gap-2 p-4 rounded-xl border border-border bg-card hover:border-violet-500/40 hover:bg-violet-500/5 transition-all text-center"
                >
                  <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${a.gradient} flex items-center justify-center`}>
                    <a.icon className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-xs font-medium">{a.label}</p>
                    <p className="text-[10px] text-muted-foreground">{a.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Recent Campaigns</h3>
            <div className="space-y-2">
              {MOCK_CAMPAIGNS.map((camp) => (
                <Link key={camp.id} href="/campaigns" className="flex items-center justify-between p-3 rounded-xl border border-border bg-card hover:border-border/80 transition-colors">
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{camp.name}</p>
                    <p className="text-xs text-muted-foreground">{camp.creatives.length} creatives</p>
                  </div>
                  <Badge variant={STATUS_COLOR[camp.status] as "green" | "yellow" | "blue" | "outline"} className="shrink-0 ml-2 capitalize">
                    {camp.status}
                  </Badge>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
