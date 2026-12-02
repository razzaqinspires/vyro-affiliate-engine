import { z } from "zod";

export const publishRequestSchema = z.object({
  contentJobId: z.string().min(1).max(128),
  videoAssetKey: z.string().min(1).max(512),
  caption: z.string().max(2200),
  productIds: z.array(z.string().min(1).max(128)).min(1).max(20),
  scheduledAt: z.string().datetime().optional(),
}).strict();

export type PublishRequest = z.infer<typeof publishRequestSchema>;
export type PublishResult = { status: "blocked"; reason: string };

/**
 * Fail-closed publisher. Do not replace until written Shopee authorization,
 * current official documentation, and exact API scopes have been reviewed.
 */
export async function publishToShopee(_request: PublishRequest): Promise<PublishResult> {
  return {
    status: "blocked",
    reason: "Shopee publishing is disabled until official authorization and API scopes are verified.",
  };
}
