export type PublishRequest={contentJobId:string;videoAssetKey:string;caption:string;productIds:string[];scheduledAt?:string};
export type PublishResult={status:"blocked";reason:string};
/** Fail-closed publisher stub. Replace only after written Shopee authorization and documented scopes are reviewed. */
export async function publishToShopee(_request:PublishRequest):Promise<PublishResult>{return {status:"blocked",reason:"Shopee publishing is disabled until official authorization and API scopes are verified."};}
