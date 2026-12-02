import { z } from "zod";

export const createContentJobSchema = z.object({
  productId: z.string().trim().min(1).max(128),
  title: z.string().trim().min(3).max(120),
  hook: z.string().trim().max(240).optional(),
  script: z.string().trim().max(10000).optional(),
  caption: z.string().trim().max(2200).optional(),
  hashtags: z.array(z.string().trim().min(1).max(60)).max(30).default([]),
  scheduledAt: z.string().datetime().optional(),
}).strict();

export type CreateContentJobInput = z.infer<typeof createContentJobSchema>;

export function validateDailyTarget(value: number): number {
  if (!Number.isInteger(value) || value < 1 || value > 30) {
    throw new Error("Daily target must be an integer between 1 and 30.");
  }
  return value;
}
