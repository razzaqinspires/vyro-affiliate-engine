import { describe, expect, it } from "vitest";
import { createContentJobSchema, validateDailyTarget } from "./content.js";

describe("content validation", () => {
  it("accepts valid content", () => {
    expect(createContentJobSchema.safeParse({
      productId: "p1",
      title: "Review botol minum",
      hashtags: ["#affiliate"],
    }).success).toBe(true);
  });

  it("rejects empty and oversized titles", () => {
    expect(createContentJobSchema.safeParse({ productId: "p1", title: "" }).success).toBe(false);
    expect(createContentJobSchema.safeParse({ productId: "p1", title: "x".repeat(121) }).success).toBe(false);
  });

  it("rejects unknown input fields", () => {
    expect(createContentJobSchema.safeParse({
      productId: "p1",
      title: "Review produk valid",
      unexpected: true,
    }).success).toBe(false);
  });

  it("accepts target 15 and rejects values outside the supported range", () => {
    expect(validateDailyTarget(15)).toBe(15);
    expect(() => validateDailyTarget(0)).toThrow();
    expect(() => validateDailyTarget(31)).toThrow();
    expect(() => validateDailyTarget(1.5)).toThrow();
  });
});
