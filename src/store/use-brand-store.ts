import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { BrandKit } from "@/lib/types";
import { MOCK_BRAND_KIT } from "@/lib/mock-data";

interface BrandState {
  brandKit: BrandKit;
  updateColors: (colors: string[]) => void;
  updateLogo: (url: string | null) => void;
  updateFonts: (fonts: BrandKit["fonts"]) => void;
  updateBrandVoice: (voice: string) => void;
  resetToDefaults: () => void;
}

export const useBrandStore = create<BrandState>()(
  persist(
    (set) => ({
      brandKit: MOCK_BRAND_KIT,
      updateColors: (colors) => set((s) => ({ brandKit: { ...s.brandKit, colors } })),
      updateLogo: (logoUrl) => set((s) => ({ brandKit: { ...s.brandKit, logoUrl } })),
      updateFonts: (fonts) => set((s) => ({ brandKit: { ...s.brandKit, fonts } })),
      updateBrandVoice: (brandVoice) => set((s) => ({ brandKit: { ...s.brandKit, brandVoice } })),
      resetToDefaults: () => set({ brandKit: MOCK_BRAND_KIT }),
    }),
    { name: "brand-kit-storage" }
  )
);
