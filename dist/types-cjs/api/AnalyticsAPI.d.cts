export declare class AnalyticsAPI {
    _client: import("../NyaitterClient.cjs").NyaitterClient;
    /** @param {import('../NyaitterClient.cjs').NyaitterClient} client */
    constructor(client: import('../NyaitterClient.cjs').NyaitterClient);
    /** @param {{ days?: 7 | 28 }} [params] */
    overview(params?: {
        days?: 7 | 28;
    }): Promise<any>;
    /** @param {{ days?: 7 | 28, limit?: number }} [params] */
    posts(params?: {
        days?: 7 | 28;
        limit?: number;
    }): Promise<any>;
}
