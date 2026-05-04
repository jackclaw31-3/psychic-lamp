import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/common/page-header";
import { MOCK_CAMPAIGNS, MOCK_CREATIVES } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Campaigns — CreativeForge" };

const STATUS_VARIANT: Record<string, "green" | "yellow" | "blue" | "outline"> = {
  active: "green",
  draft: "yellow",
  scheduled: "blue",
  paused: "outline",
};

export default function CampaignsPage() {
  return (
    <div>
      <PageHeader
        title="Campaigns"
        description="Group and manage your AI-generated creatives."
        actions={
          <Button variant="gradient" size="sm" className="gap-2">
            <Plus className="w-4 h-4" /> New Campaign
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {MOCK_CAMPAIGNS.map((camp) => {
          const creatives = MOCK_CREATIVES.filter((c) => camp.creatives.includes(c.id));
          const cover = creatives[0];
          return (
            <div key={camp.id} className="group rounded-2xl border border-border bg-card overflow-hidden hover:border-violet-500/40 transition-all">
              {/* Cover image grid */}
              <div className="aspect-video bg-muted relative overflow-hidden">
                {cover ? (
                  <Image src={cover.thumbnailUrl} alt={camp.name} fill className="object-cover" sizes="400px" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-muted-foreground text-sm">No creatives yet</div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <Badge variant={STATUS_VARIANT[camp.status]} className="capitalize">{camp.status}</Badge>
                  <span className="text-xs text-white/80">{creatives.length} creatives</span>
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-semibold text-sm mb-1">{camp.name}</h3>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1.5">
                    {camp.platform.map((p) => (
                      <span key={p} className="text-xs bg-muted text-muted-foreground rounded-full px-2 py-0.5 capitalize">{p}</span>
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground">{formatDate(camp.updatedAt)}</span>
                </div>
              </div>
            </div>
          );
        })}

        {/* Add campaign card */}
        <Link href="#" className="rounded-2xl border-2 border-dashed border-border hover:border-violet-500/40 bg-card/50 flex flex-col items-center justify-center gap-3 p-8 transition-all group min-h-[200px]">
          <div className="w-10 h-10 rounded-xl bg-muted group-hover:bg-violet-500/15 flex items-center justify-center transition-colors">
            <Plus className="w-5 h-5 text-muted-foreground group-hover:text-violet-400 transition-colors" />
          </div>
          <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">New Campaign</p>
        </Link>
      </div>
    </div>
  );
}
