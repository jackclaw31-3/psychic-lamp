import type { Product, Creative, Campaign, Template, DashboardStats, BrandKit } from "./types";

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Premium Leather Watch",
    description: "Classic minimalist timepiece with genuine leather strap",
    category: "Accessories",
    tags: ["luxury", "minimal", "leather"],
    images: [
      { id: "pi1", url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80", isBackground: false },
    ],
    createdAt: "2024-01-15",
  },
  {
    id: "p2",
    name: "Neon Running Shoes",
    description: "High-performance athletic footwear for serious runners",
    category: "Footwear",
    tags: ["sport", "performance", "colorful"],
    images: [
      { id: "pi2", url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80", isBackground: false },
    ],
    createdAt: "2024-01-20",
  },
  {
    id: "p3",
    name: "Vitamin C Serum",
    description: "Brightening antioxidant serum for radiant skin",
    category: "Beauty",
    tags: ["skincare", "brightening", "vitamin-c"],
    images: [
      { id: "pi3", url: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80", isBackground: false },
    ],
    createdAt: "2024-01-22",
  },
  {
    id: "p4",
    name: "Insulated Coffee Tumbler",
    description: "Keep beverages hot or cold for 24 hours",
    category: "Kitchen",
    tags: ["sustainable", "lifestyle", "coffee"],
    images: [
      { id: "pi4", url: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80", isBackground: false },
    ],
    createdAt: "2024-02-01",
  },
  {
    id: "p5",
    name: "Wireless Earbuds Pro",
    description: "Active noise cancellation with 30-hour battery life",
    category: "Electronics",
    tags: ["audio", "wireless", "tech"],
    images: [
      { id: "pi5", url: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80", isBackground: false },
    ],
    createdAt: "2024-02-05",
  },
  {
    id: "p6",
    name: "Linen Tote Bag",
    description: "Eco-friendly everyday carry bag in natural linen",
    category: "Bags",
    tags: ["sustainable", "eco", "fashion"],
    images: [
      { id: "pi6", url: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80", isBackground: false },
    ],
    createdAt: "2024-02-10",
  },
  {
    id: "p7",
    name: "Rose Gold Sunglasses",
    description: "UV400 protection with stylish polarized lenses",
    category: "Accessories",
    tags: ["fashion", "summer", "uv-protection"],
    images: [
      { id: "pi7", url: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80", isBackground: false },
    ],
    createdAt: "2024-02-14",
  },
  {
    id: "p8",
    name: "Matcha Powder Premium",
    description: "Ceremonial grade Japanese matcha for daily wellness",
    category: "Food & Beverage",
    tags: ["health", "organic", "japanese"],
    images: [
      { id: "pi8", url: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=800&q=80", isBackground: false },
    ],
    createdAt: "2024-02-20",
  },
];

export const MOCK_CREATIVES: Creative[] = [
  { id: "c1", productId: "p1", productName: "Premium Leather Watch", format: "instagram_square", mode: "image", prompt: "Luxury lifestyle shot on marble surface", backgroundPreset: "studio_texture", status: "completed", outputUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80", thumbnailUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=70", createdAt: "2024-03-01" },
  { id: "c2", productId: "p2", productName: "Neon Running Shoes", format: "instagram_story", mode: "image", prompt: "Dynamic athlete shot on urban street", backgroundPreset: "lifestyle_urban", status: "completed", outputUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=1067&fit=crop&q=80", thumbnailUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=533&fit=crop&q=70", createdAt: "2024-03-02" },
  { id: "c3", productId: "p3", productName: "Vitamin C Serum", format: "facebook_feed", mode: "image", prompt: "Clean beauty flat lay with citrus elements", backgroundPreset: "lifestyle_minimal", status: "completed", outputUrl: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=1200&h=630&fit=crop&q=80", thumbnailUrl: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=70", createdAt: "2024-03-03" },
  { id: "c4", productId: "p4", productName: "Coffee Tumbler", format: "tiktok_vertical", mode: "video", prompt: "Morning coffee ritual in a cozy café", backgroundPreset: "lifestyle_coffee", status: "completed", outputUrl: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600&h=1067&fit=crop&q=80", thumbnailUrl: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=300&h=533&fit=crop&q=70", createdAt: "2024-03-04" },
  { id: "c5", productId: "p5", productName: "Wireless Earbuds Pro", format: "google_display", mode: "image", prompt: "Tech product on gradient background", backgroundPreset: "studio_gradient", status: "completed", outputUrl: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=1200&h=630&fit=crop&q=80", thumbnailUrl: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&q=70", createdAt: "2024-03-05" },
  { id: "c6", productId: "p6", productName: "Linen Tote Bag", format: "instagram_square", mode: "image", prompt: "Summer outdoor lifestyle shot", backgroundPreset: "lifestyle_beach", status: "completed", outputUrl: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80", thumbnailUrl: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=70", createdAt: "2024-03-06" },
  { id: "c7", productId: "p7", productName: "Rose Gold Sunglasses", format: "instagram_story", mode: "image", prompt: "Beach fashion editorial", backgroundPreset: "lifestyle_beach", status: "completed", outputUrl: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&h=1067&fit=crop&q=80", thumbnailUrl: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=300&h=533&fit=crop&q=70", createdAt: "2024-03-07" },
  { id: "c8", productId: "p8", productName: "Matcha Powder", format: "facebook_feed", mode: "image", prompt: "Japanese wellness aesthetic", backgroundPreset: "lifestyle_minimal", status: "completed", outputUrl: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=1200&h=630&fit=crop&q=80", thumbnailUrl: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400&q=70", createdAt: "2024-03-08" },
  { id: "c9", productId: "p1", productName: "Premium Leather Watch", format: "youtube_thumbnail", mode: "image", prompt: "Watch review YouTube thumbnail", backgroundPreset: "studio_dark", status: "completed", outputUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1280&h=720&fit=crop&q=80", thumbnailUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=70", createdAt: "2024-03-09" },
  { id: "c10", productId: "p2", productName: "Neon Running Shoes", format: "google_display", mode: "image", prompt: "Sports performance ad", backgroundPreset: "lifestyle_gym", status: "completed", outputUrl: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=1200&h=630&fit=crop&q=80", thumbnailUrl: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&q=70", createdAt: "2024-03-10" },
  { id: "c11", productId: "p3", productName: "Vitamin C Serum", format: "instagram_story", mode: "video", prompt: "Skincare routine tutorial", backgroundPreset: "studio_white", status: "completed", outputUrl: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=600&h=1067&fit=crop&q=80", thumbnailUrl: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=300&h=533&fit=crop&q=70", createdAt: "2024-03-11" },
  { id: "c12", productId: "p5", productName: "Wireless Earbuds Pro", format: "tiktok_vertical", mode: "video", prompt: "Unboxing reaction video", backgroundPreset: "lifestyle_urban", status: "completed", outputUrl: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&h=1067&fit=crop&q=80", thumbnailUrl: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=300&h=533&fit=crop&q=70", createdAt: "2024-03-12" },
];

export const MOCK_CAMPAIGNS: Campaign[] = [
  { id: "camp1", name: "Spring Collection Launch", platform: ["instagram", "tiktok"], creatives: ["c1", "c2", "c6", "c7"], status: "active", createdAt: "2024-03-01", updatedAt: "2024-03-10" },
  { id: "camp2", name: "Tech Products Q1", platform: ["google", "facebook"], creatives: ["c5", "c9", "c10", "c12"], status: "active", createdAt: "2024-03-05", updatedAt: "2024-03-12" },
  { id: "camp3", name: "Beauty & Wellness", platform: ["instagram", "facebook"], creatives: ["c3", "c8", "c11"], status: "draft", createdAt: "2024-03-08", updatedAt: "2024-03-08" },
  { id: "camp4", name: "Holiday Season 2024", platform: ["instagram", "tiktok", "facebook"], creatives: ["c4"], status: "scheduled", createdAt: "2024-02-20", updatedAt: "2024-02-25" },
];

export const MOCK_TEMPLATES: Template[] = [
  { id: "t1", name: "Luxury Product Spotlight", category: "Luxury", thumbnailUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80", formats: ["instagram_square", "facebook_feed"], backgroundPreset: "studio_texture", prompt: "High-end luxury product on marble surface with dramatic lighting" },
  { id: "t2", name: "Summer Vibes", category: "Seasonal", thumbnailUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&q=80", formats: ["instagram_square", "instagram_story", "tiktok_vertical"], backgroundPreset: "lifestyle_beach", prompt: "Summer lifestyle product shot at golden hour beach" },
  { id: "t3", name: "Clean Beauty", category: "Beauty", thumbnailUrl: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80", formats: ["instagram_square", "facebook_feed"], backgroundPreset: "lifestyle_minimal", prompt: "Minimalist beauty product flat lay with botanicals" },
  { id: "t4", name: "Street Style", category: "Fashion", thumbnailUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80", formats: ["instagram_story", "tiktok_vertical"], backgroundPreset: "lifestyle_urban", prompt: "Edgy street fashion product in urban environment" },
  { id: "t5", name: "Sport Performance", category: "Sports", thumbnailUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&q=80", formats: ["instagram_square", "google_display"], backgroundPreset: "lifestyle_gym", prompt: "Dynamic sports product shot with motion blur effect" },
  { id: "t6", name: "Café Culture", category: "Lifestyle", thumbnailUrl: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&q=80", formats: ["instagram_square", "facebook_feed"], backgroundPreset: "lifestyle_coffee", prompt: "Warm café atmosphere product styling" },
  { id: "t7", name: "Dark Luxury", category: "Luxury", thumbnailUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&q=80", formats: ["instagram_square", "youtube_thumbnail"], backgroundPreset: "studio_dark", prompt: "Dramatic dark luxury product against moody background" },
  { id: "t8", name: "Nature & Wellness", category: "Wellness", thumbnailUrl: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400&q=80", formats: ["instagram_square", "facebook_feed"], backgroundPreset: "lifestyle_nature", prompt: "Organic wellness product surrounded by natural elements" },
  { id: "t9", name: "Tech Showcase", category: "Tech", thumbnailUrl: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&q=80", formats: ["google_display", "youtube_thumbnail"], backgroundPreset: "studio_gradient", prompt: "Modern tech product on gradient studio background" },
  { id: "t10", name: "Holiday Magic", category: "Seasonal", thumbnailUrl: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=400&q=80", formats: ["instagram_square", "instagram_story", "facebook_feed"], backgroundPreset: "seasonal_holiday", prompt: "Festive holiday product arrangement with warm lighting" },
  { id: "t11", name: "Minimal Grid", category: "Minimal", thumbnailUrl: "https://images.unsplash.com/photo-1542621334-a254cf47733d?w=400&q=80", formats: ["instagram_square"], backgroundPreset: "lifestyle_minimal", prompt: "Ultra-clean minimal product presentation on white" },
  { id: "t12", name: "Studio Classic", category: "Studio", thumbnailUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", formats: ["instagram_square", "facebook_feed", "google_display"], backgroundPreset: "studio_white", prompt: "Professional studio product photography look" },
];

export const MOCK_DASHBOARD_STATS: DashboardStats = {
  totalCreatives: 247,
  activeCampaigns: 8,
  totalDownloads: 1204,
  creditsRemaining: 342,
  creditsTotal: 500,
  creativesChange: "+18% this month",
  campaignsChange: "+3 this week",
  downloadsChange: "+24% this month",
};

export const MOCK_BRAND_KIT: BrandKit = {
  colors: ["#8b5cf6", "#ec4899", "#06b6d4", "#f59e0b", "#10b981"],
  logoUrl: null,
  fonts: {
    heading: "Inter",
    body: "Inter",
  },
  brandVoice: "Premium, modern, and accessible. We speak to ambitious e-commerce brands looking to level up their visual presence.",
};

export const MOCK_TESTIMONIALS = [
  { id: "1", name: "Sarah Chen", role: "Shopify Store Owner", store: "LuminaSkin", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80", quote: "CreativeForge cut our ad creation time from 3 days to 20 minutes. Our ROAS literally doubled in the first month.", rating: 5 },
  { id: "2", name: "Marcus Johnson", role: "E-com Agency", store: "BoldBrands Agency", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80", quote: "We manage 15+ Shopify stores and this tool is a game-changer. Our clients ask how we create content so fast.", rating: 5 },
  { id: "3", name: "Priya Sharma", role: "Founder & CMO", store: "ActiveRoots", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80", quote: "The AI background removal alone saved us $2,000/month in photo studio costs. The results are stunning.", rating: 5 },
  { id: "4", name: "Tom Weber", role: "Brand Manager", store: "BrewCraft Co.", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80", quote: "We went from 10 creatives per week to 100+. Our social engagement is up 340% since we started using it.", rating: 5 },
  { id: "5", name: "Aisha Obi", role: "DTC Brand Founder", store: "GlowLab Beauty", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&q=80", quote: "Finally an AI tool that actually understands e-commerce. Every format is perfect and on-brand every time.", rating: 5 },
  { id: "6", name: "David Park", role: "Performance Marketer", store: "NovaTech Store", avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&q=80", quote: "I tested 6 AI creative tools and this is the only one that produces creatives that actually convert.", rating: 5 },
];
