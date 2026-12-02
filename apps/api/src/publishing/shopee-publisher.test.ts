import {describe,expect,it} from "vitest";
import {publishToShopee} from "./shopee-publisher.js";
describe("Shopee publisher gate",()=>{it("always blocks in foundation release",async()=>{const result=await publishToShopee({contentJobId:"job_test",videoAssetKey:"private/video.mp4",caption:"Test",productIds:["product_test"]});expect(result.status).toBe("blocked");expect(result.reason).toContain("authorization");});});
