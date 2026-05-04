"use client";

import { usePathname } from "next/navigation";
import { Bell, Menu } from "lucide-react";
import { UserButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";

const BREADCRUMBS: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/studio": "Creative Studio",
  "/campaigns": "Campaigns",
  "/products": "Products",
  "/templates": "Templates",
  "/brand-kit": "Brand Kit",
  "/billing": "Billing",
  "/settings": "Settings",
};

interface AppTopbarProps {
  onMenuToggle?: () => void;
}

export function AppTopbar({ onMenuToggle }: AppTopbarProps) {
  const pathname = usePathname();
  const segment = "/" + pathname.split("/")[1];
  const label = BREADCRUMBS[segment] || "Dashboard";

  return (
    <header className="h-16 border-b border-border bg-card/50 flex items-center justify-between px-5 shrink-0">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="md:hidden" onClick={onMenuToggle}>
          <Menu className="w-5 h-5" />
        </Button>
        <div>
          <h2 className="text-sm font-semibold text-foreground">{label}</h2>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-violet-400 rounded-full" />
        </Button>
        <UserButton
          appearance={{
            variables: { colorPrimary: "#8b5cf6" },
            elements: { avatarBox: "w-8 h-8" },
          }}
        />
      </div>
    </header>
  );
}
