import "dotenv/config";
import { z } from "zod";
const schema=z.object({NODE_ENV:z.enum(["development","test","production"]).default("development"),API_PORT:z.coerce.number().int().positive().default(4000),SHOPEE_INTEGRATION_ENABLED:z.string().default("false"),SHOPEE_AUTHORIZATION_EVIDENCE:z.string().optional()});
export const config=schema.parse(process.env);
export const shopeePublishingEnabled=false;
