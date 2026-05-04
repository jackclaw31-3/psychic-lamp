/* eslint-disable @typescript-eslint/no-unused-vars */
// STUB: Replace with real Fal.ai API calls when FAL_KEY is configured
// Install: npm install @fal-ai/serverless-client
// Docs: https://docs.fal.ai

// Models:
// Image generation: "fal-ai/flux/schnell" (fast) | "fal-ai/flux-pro" (quality)
// Background removal: "fal-ai/birefnet"
// Video generation: "fal-ai/kling-video/v1.5/standard/text-to-video"

export async function generateImage(_params: {
  productImageUrl: string;
  backgroundImageUrl: string;
  prompt: string;
  format: string;
}): Promise<{ imageUrl: string }> {
  if (!process.env.FAL_KEY) {
    throw new Error("FAL_KEY not configured");
  }

  // Real implementation:
  // const fal = await import("@fal-ai/serverless-client");
  // fal.config({ credentials: process.env.FAL_KEY });
  // const result = await fal.subscribe("fal-ai/flux/schnell", {
  //   input: {
  //     prompt: `Product photography: ${params.prompt}. Professional e-commerce style.`,
  //     image_url: params.productImageUrl,
  //   },
  // });
  // return { imageUrl: result.images[0].url };

  throw new Error("Not implemented — add FAL_KEY to enable real generation");
}

export async function removeBackground(_imageUrl: string): Promise<{ imageUrl: string }> {
  if (!process.env.FAL_KEY) {
    throw new Error("FAL_KEY not configured");
  }

  // Real implementation:
  // const fal = await import("@fal-ai/serverless-client");
  // fal.config({ credentials: process.env.FAL_KEY });
  // const result = await fal.subscribe("fal-ai/birefnet", {
  //   input: { image_url: imageUrl },
  // });
  // return { imageUrl: result.image.url };

  throw new Error("Not implemented — add FAL_KEY to enable background removal");
}

export async function generateVideo(_params: {
  imageUrl: string;
  prompt: string;
}): Promise<{ videoUrl: string }> {
  if (!process.env.FAL_KEY) {
    throw new Error("FAL_KEY not configured");
  }

  // Real implementation:
  // const fal = await import("@fal-ai/serverless-client");
  // fal.config({ credentials: process.env.FAL_KEY });
  // const result = await fal.subscribe("fal-ai/kling-video/v1.5/standard/text-to-video", {
  //   input: {
  //     prompt: params.prompt,
  //     image_url: params.imageUrl,
  //     duration: "5",
  //   },
  // });
  // return { videoUrl: result.video.url };

  throw new Error("Not implemented — add FAL_KEY to enable video generation");
}
