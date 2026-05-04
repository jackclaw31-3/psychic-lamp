"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Wand2, Megaphone, Package,
  LayoutTemplate, Palette, CreditCard, Sparkles, Settings,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { APP_NAME } from "@/lib/constants";
import { MOCK_DASHBOARD_STATS } from "@/lib/mock-data";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/studio", label: "Creative Studio", icon: Wand2, badge: "AI" },
  { href: "/campaigns", label: "Campaigns", icon: Megaphone },
  { href: "/products", label: "Products", icon: Package },
  { href: "/templates", label: "Templates", icon: LayoutTemplate },
  { href: "/brand-kit", label: "Brand Kit", icon: Palette },
  { href: "/billing", label: "Billing", icon: CreditCard },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { creditsRemaining, creditsTotal } = MOCK_DASHBOARD_STATS;
  const pct = Math.round((creditsRemaining / creditsTotal) * 100);

  return (
    <aside className="w-64 shrink-0 flex flex-col h-full border-r border-border bg-card">
      {/* Logo */}
      <div className="h-16 flex items-center gap-2.5 px-5 border-b border-border">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-600 to-violet-400 flex items-center justify-center">
          <Sparkles className="w-3.5 h-3.5 text-white" />
        </div>
        <span className="font-bold text-base gradient-text">{APP_NAME}</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all group",
                active
                  ? "bg-violet-500/15 text-violet-400"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              <item.icon className={cn("w-4 h-4 shrink-0", active && "text-violet-400")} />
              <span className="flex-1">{item.label}</span>
              {item.badge && (
                <Badge variant="violet" className="text-[10px] px-1.5 py-0">{item.badge}</Badge>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Credits widget */}
      <div className="px-3 py-4 border-t border-border">
        <div className="bg-muted/50 rounded-xl p-3">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-medium text-foreground">Credits</span>
            <span className="text-xs text-muted-foreground">{creditsRemaining}/{creditsTotal}</span>
          </div>
          <Progress value={pct} className="h-1.5 mb-2" />
          {pct < 20 && (
            <Link href="/billing" className="text-xs text-violet-400 hover:text-violet-300 font-medium">
              ↑ Upgrade for more
            </Link>
          )}
          {pct >= 20 && (
            <p className="text-xs text-muted-foreground">{pct}% remaining</p>
          )}
        </div>
      </div>
    </aside>
  );
}
