"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Search, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/common/page-header";
import { EmptyState } from "@/components/common/empty-state";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
import { Package } from "lucide-react";

export default function ProductsPage() {
  const [query, setQuery] = useState("");

  const filtered = MOCK_PRODUCTS.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <PageHeader
        title="Products"
        description="Manage your product catalog for creative generation."
        actions={
          <Button variant="gradient" size="sm" className="gap-2">
            <Plus className="w-4 h-4" /> Add Product
          </Button>
        }
      />

      <div className="relative mb-6 max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search products..." value={query} onChange={(e) => setQuery(e.target.value)} className="pl-9" />
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={Package} title="No products found" description="Upload your first product to start generating creatives." />
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((p) => (
            <div key={p.id} className="group rounded-2xl border border-border bg-card overflow-hidden hover:border-violet-500/40 transition-all">
              <div className="relative aspect-square bg-muted overflow-hidden">
                <Image src={p.images[0]?.url ?? ""} alt={p.name} fill className="object-cover group-hover:scale-105 transition-transform duration-300" sizes="250px" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-200 flex items-center justify-center gap-2">
                  <Button variant="secondary" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity gap-1.5 text-xs" asChild>
                    <Link href="/studio">
                      <Wand2 className="w-3 h-3" /> Generate
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="p-3">
                <p className="font-medium text-sm truncate mb-1">{p.name}</p>
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-[10px]">{p.category}</Badge>
                  <span className="text-xs text-muted-foreground">{p.images.length} image{p.images.length !== 1 ? "s" : ""}</span>
                </div>
                {p.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {p.tags.slice(0, 2).map((t) => (
                      <span key={t} className="text-[10px] bg-muted text-muted-foreground rounded-full px-2 py-0.5">{t}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
