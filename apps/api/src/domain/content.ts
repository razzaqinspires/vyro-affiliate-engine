import { z } from "zod";
export const createContentJobSchema=z.object({productId:z.string().min(1),title:z.string().min(3).max(120),hook:z.string().max(240).optional(),script:z.string().max(10000).optional(),caption:z.string().max(2200).optional(),hashtags:z.array(z.string().max(60)).max(30).default([]),scheduledAt:z.string().datetime().optional()});
export type CreateContentJobInput=z.infer<typeof createContentJobSchema>;
export function validateDailyTarget(value:number):number{if(!Number.isInteger(value)||value<1||value>30)throw new Error("Daily target must be an integer between 1 and 30.");return value;}
