"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/common/page-header";
import { MOCK_TEMPLATES } from "@/lib/mock-data";

const CATEGORIES = ["All", "Luxury", "Lifestyle", "Studio", "Seasonal", "Beauty", "Sports", "Tech", "Wellness", "Fashion", "Minimal"];

export default function TemplatesPage() {
  const [cat, setCat] = useState("All");

  const filtered = cat === "All" ? MOCK_TEMPLATES : MOCK_TEMPLATES.filter((t) => t.category === cat);

  return (
    <div>
      <PageHeader title="Templates" description="Start with a proven creative template — just add your product." />

      <div className="flex gap-2 flex-wrap mb-6">
        {CATEGORIES.map((c) => (
          <button key={c} onClick={() => setCat(c)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${cat === c ? "bg-violet-500 text-white" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}>
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map((t) => (
          <div key={t.id} className="group rounded-2xl border border-border bg-card overflow-hidden hover:border-violet-500/40 transition-all">
            <div className="relative aspect-square bg-muted overflow-hidden">
              <Image src={t.thumbnailUrl} alt={t.name} fill className="object-cover group-hover:scale-105 transition-transform duration-300" sizes="250px" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors duration-200 flex items-center justify-center">
                <Button variant="gradient" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity gap-1.5 text-xs" asChild>
                  <Link href="/studio">
                    <Wand2 className="w-3.5 h-3.5" /> Use Template
                  </Link>
                </Button>
              </div>
              <div className="absolute top-2 left-2">
                <Badge variant="violet" className="text-[10px]">{t.category}</Badge>
              </div>
            </div>
            <div className="p-3">
              <p className="font-medium text-sm truncate mb-1.5">{t.name}</p>
              <div className="flex flex-wrap gap-1">
                {t.formats.slice(0, 3).map((f) => (
                  <span key={f} className="text-[10px] bg-muted text-muted-foreground rounded-full px-1.5 py-0.5">
                    {f.split("_")[0]}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
