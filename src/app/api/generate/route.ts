import { NextRequest, NextResponse } from "next/server";
import { FORMAT_OUTPUT_IMAGES } from "@/lib/constants";
import type { CreativeFormat } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { productId, format } = body as {
      productId: string;
      format: CreativeFormat;
      prompt?: string;
      backgroundPreset?: string;
    };

    if (!productId || !format) {
      return NextResponse.json({ error: "productId and format are required" }, { status: 400 });
    }

    // If FAL_KEY is configured, use real AI generation
    if (process.env.FAL_KEY) {
      // TODO: wire up real fal.ai call from lib/fal.ts
      // const { generateImage } = await import("@/lib/fal");
      // const result = await generateImage({ productImageUrl, backgroundImageUrl, prompt: prompt ?? "", format });
      // return NextResponse.json({ jobId: `job_${Date.now()}`, outputUrl: result.imageUrl });
    }

    // Mock response — simulate 3s generation on client via simulateGeneration()
    const outputUrl = FORMAT_OUTPUT_IMAGES[format];
    return NextResponse.json({
      jobId: `job_${Date.now()}`,
      outputUrl,
      mock: true,
    });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
