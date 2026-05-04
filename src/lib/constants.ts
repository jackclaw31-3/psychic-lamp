import type { CreativeFormat, FormatConfig, PlanConfig } from "./types";

export const APP_NAME = "CreativeForge";
export const APP_TAGLINE = "AI-Powered Creative Studio for E-Commerce";

export const FORMATS: FormatConfig[] = [
  { id: "instagram_square", label: "Instagram Post", platform: "Instagram", width: 1080, height: 1080, aspectRatio: "1:1" },
  { id: "instagram_story", label: "Instagram Story", platform: "Instagram", width: 1080, height: 1920, aspectRatio: "9:16" },
  { id: "facebook_feed", label: "Facebook Feed", platform: "Facebook", width: 1200, height: 628, aspectRatio: "1.91:1" },
  { id: "tiktok_vertical", label: "TikTok Video", platform: "TikTok", width: 1080, height: 1920, aspectRatio: "9:16" },
  { id: "google_display", label: "Google Display", platform: "Google", width: 1200, height: 628, aspectRatio: "1.91:1" },
  { id: "youtube_thumbnail", label: "YouTube Thumb", platform: "YouTube", width: 1280, height: 720, aspectRatio: "16:9" },
];

export const BACKGROUND_PRESETS = [
  { id: "lifestyle_outdoor", label: "Outdoor Lifestyle", category: "Lifestyle", imageUrl: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&q=80" },
  { id: "studio_white", label: "Clean Studio", category: "Studio", imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80" },
  { id: "lifestyle_urban", label: "Urban Street", category: "Lifestyle", imageUrl: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400&q=80" },
  { id: "lifestyle_nature", label: "Nature & Forest", category: "Lifestyle", imageUrl: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=400&q=80" },
  { id: "studio_gradient", label: "Gradient Studio", category: "Studio", imageUrl: "https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=400&q=80" },
  { id: "lifestyle_coffee", label: "Café Vibes", category: "Lifestyle", imageUrl: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&q=80" },
  { id: "seasonal_holiday", label: "Holiday Seasonal", category: "Seasonal", imageUrl: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=400&q=80" },
  { id: "lifestyle_minimal", label: "Minimal Flat Lay", category: "Minimal", imageUrl: "https://images.unsplash.com/photo-1542621334-a254cf47733d?w=400&q=80" },
  { id: "studio_dark", label: "Dark Luxury", category: "Studio", imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&q=80" },
  { id: "lifestyle_gym", label: "Active & Sport", category: "Lifestyle", imageUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&q=80" },
  { id: "lifestyle_beach", label: "Beach & Summer", category: "Lifestyle", imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&q=80" },
  { id: "studio_texture", label: "Marble Texture", category: "Studio", imageUrl: "https://images.unsplash.com/photo-1558618047-f4e60c0b4a13?w=400&q=80" },
];

export const PLANS: PlanConfig[] = [
  {
    id: "starter",
    name: "Starter",
    price: 29,
    credits: 500,
    images: 50,
    videos: 10,
    seats: 1,
    features: [
      "500 AI credits/month",
      "50 image generations",
      "10 video generations",
      "All output formats",
      "Brand Kit",
      "Email support",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    price: 79,
    credits: 2000,
    images: "Unlimited",
    videos: 50,
    seats: 1,
    highlighted: true,
    features: [
      "2,000 AI credits/month",
      "Unlimited image generations",
      "50 video generations",
      "All output formats",
      "Brand Kit + Templates",
      "Background removal",
      "Priority generation",
      "Priority support",
    ],
  },
  {
    id: "agency",
    name: "Agency",
    price: 199,
    credits: 10000,
    images: "Unlimited",
    videos: "Unlimited",
    seats: 5,
    features: [
      "10,000 AI credits/month",
      "Unlimited image & video",
      "5 team seats",
      "White-label exports",
      "API access",
      "Custom brand kits",
      "Dedicated account manager",
      "SLA support",
    ],
  },
];

export const MOCK_GENERATION_DELAY_MS = 3500;

export const GENERATION_STATUS_MESSAGES = [
  "Analyzing product...",
  "Setting up scene composition...",
  "Applying lighting & shadows...",
  "Applying brand colors...",
  "Rendering final output...",
];

export const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: "LayoutDashboard" },
  { href: "/studio", label: "Creative Studio", icon: "Wand2", badge: "AI" },
  { href: "/campaigns", label: "Campaigns", icon: "Megaphone" },
  { href: "/products", label: "Products", icon: "Package" },
  { href: "/templates", label: "Templates", icon: "LayoutTemplate" },
  { href: "/brand-kit", label: "Brand Kit", icon: "Palette" },
  { href: "/billing", label: "Billing", icon: "CreditCard" },
] as const;

export const FORMAT_OUTPUT_IMAGES: Record<CreativeFormat, string> = {
  instagram_square: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1080&h=1080&fit=crop&q=85",
  instagram_story: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=1067&fit=crop&q=85",
  facebook_feed: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=1200&h=630&fit=crop&q=85",
  tiktok_vertical: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&h=1067&fit=crop&q=85",
  google_display: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=1200&h=630&fit=crop&q=85",
  youtube_thumbnail: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=1280&h=720&fit=crop&q=85",
};
