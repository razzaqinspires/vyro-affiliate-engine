import { describe, expect, it } from "vitest";
import { publishRequestSchema, publishToShopee } from "./shopee-publisher.js";

const validRequest = {
  contentJobId: "job_test",
  videoAssetKey: "private/video.mp4",
  caption: "Test",
  productIds: ["product_test"],
};

describe("Shopee publisher gate", () => {
  it("accepts a well-formed request for gate evaluation", () => {
    expect(publishRequestSchema.safeParse(validRequest).success).toBe(true);
  });

  it("rejects an empty product list", () => {
    expect(publishRequestSchema.safeParse({ ...validRequest, productIds: [] }).success).toBe(false);
  });

  it("always blocks in the foundation release", async () => {
    const parsed = publishRequestSchema.parse(validRequest);
    const result = await publishToShopee(parsed);
    expect(result.status).toBe("blocked");
    expect(result.reason).toContain("authorization");
  });
});
