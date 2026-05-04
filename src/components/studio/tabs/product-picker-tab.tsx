"use client";

import { useState } from "react";
import Image from "next/image";
import { Search, Check } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useStudioStore } from "@/store/use-studio-store";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function ProductPickerTab() {
  const [query, setQuery] = useState("");
  const { selectedProduct, setProduct } = useStudioStore();

  const filtered = MOCK_PRODUCTS.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-3">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search products..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-9 h-8 text-sm"
        />
      </div>
      <ScrollArea className="h-64">
        <div className="space-y-1.5 pr-2">
          {filtered.map((p) => {
            const isSelected = selectedProduct?.id === p.id;
            return (
              <button
                key={p.id}
                onClick={() => setProduct(p)}
                className={cn(
                  "w-full flex items-center gap-3 p-2.5 rounded-lg border transition-all text-left",
                  isSelected
                    ? "border-violet-500 bg-violet-500/10"
                    : "border-border bg-card hover:border-border/80 hover:bg-accent/50"
                )}
              >
                <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-border shrink-0">
                  <Image src={p.images[0]?.url ?? ""} alt={p.name} fill className="object-cover" sizes="40px" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{p.name}</p>
                  <p className="text-xs text-muted-foreground">{p.category}</p>
                </div>
                {isSelected && <Check className="w-4 h-4 text-violet-400 shrink-0" />}
              </button>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
}
