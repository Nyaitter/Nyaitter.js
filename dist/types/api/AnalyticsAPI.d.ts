export declare class AnalyticsAPI {
    _client: import("../NyaitterClient.js").NyaitterClient;
    /** @param {import('../NyaitterClient.js').NyaitterClient} client */
    constructor(client: import('../NyaitterClient.js').NyaitterClient);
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
