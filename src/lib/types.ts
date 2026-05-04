export type Plan = "free" | "starter" | "pro" | "agency";

export type CreativeFormat =
  | "instagram_square"
  | "instagram_story"
  | "facebook_feed"
  | "tiktok_vertical"
  | "google_display"
  | "youtube_thumbnail";

export type CreativeStatus = "idle" | "queued" | "generating" | "completed" | "failed";

export type CreativeMode = "image" | "video" | "ad_copy";

export interface FormatConfig {
  id: CreativeFormat;
  label: string;
  platform: string;
  width: number;
  height: number;
  aspectRatio: string;
}

export interface ProductImage {
  id: string;
  url: string;
  isBackground: boolean;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  images: ProductImage[];
  tags: string[];
  createdAt: string;
}

export interface Creative {
  id: string;
  productId: string;
  productName: string;
  format: CreativeFormat;
  mode: CreativeMode;
  prompt: string;
  backgroundPreset: string;
  status: CreativeStatus;
  outputUrl: string;
  thumbnailUrl: string;
  adCopy?: string;
  createdAt: string;
}

export interface Campaign {
  id: string;
  name: string;
  platform: string[];
  creatives: string[];
  status: "active" | "draft" | "scheduled" | "paused";
  createdAt: string;
  updatedAt: string;
}

export interface BrandKit {
  colors: string[];
  logoUrl: string | null;
  fonts: {
    heading: string;
    body: string;
  };
  brandVoice: string;
}

export interface GenerationJob {
  id: string;
  status: CreativeStatus;
  progress: number;
  statusMessage: string;
  outputUrl: string | null;
  format: CreativeFormat;
  mode: CreativeMode;
}

export interface PlanConfig {
  id: Plan;
  name: string;
  price: number;
  credits: number;
  images: number | "Unlimited";
  videos: number | "Unlimited";
  seats: number;
  features: string[];
  highlighted?: boolean;
}

export interface Template {
  id: string;
  name: string;
  category: string;
  thumbnailUrl: string;
  formats: CreativeFormat[];
  backgroundPreset: string;
  prompt: string;
}

export interface DashboardStats {
  totalCreatives: number;
  activeCampaigns: number;
  totalDownloads: number;
  creditsRemaining: number;
  creditsTotal: number;
  creativesChange: string;
  campaignsChange: string;
  downloadsChange: string;
}
