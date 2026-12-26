/**
 * Web Push 通知 API
 * ブラウザプッシュ通知の公開鍵取得・購読登録・購読解除を行います。
 */
export declare class PushAPI {
    _client: import("../NyaitterClient.cjs").NyaitterClient;
    /** @param {import('../NyaitterClient.cjs').NyaitterClient} client */
    constructor(client: import('../NyaitterClient.cjs').NyaitterClient);
    /**
     * Web Push 通知のサーバー設定を取得します。
     *
     * @returns {Promise<{ enabled: boolean, vapid_public_key: string|null, subscription_count: number }>}
     */
    getConfig(): Promise<{
        enabled: boolean;
        vapid_public_key: string | null;
        subscription_count: number;
    }>;
    /**
     * ブラウザの PushSubscription をサーバーに登録します。
     *
     * @param {object} params
     * @param {PushSubscription|object} params.subscription - ブラウザの PushSubscription オブジェクト
     * @param {import('../NyaitterClient.cjs').RequestOptions} [options]
     * @returns {Promise<{ success: boolean }>}
     */
    subscribe(params: {
        subscription: PushSubscription | object;
    }, options?: import('../NyaitterClient.cjs').RequestOptions): Promise<{
        success: boolean;
    }>;
    /**
     * プッシュ通知からの引き継ぎ署名を検証します。
     *
     * @param {object} params
     * @param {number|string} params.userId - 引き継ぎ先のユーザー ID
     * @param {number|string} params.notificationId - 通知 ID
     * @param {string} params.type - 引き継ぎ種別
     * @param {number|string} params.targetId - 引き継ぎ対象の ID
     * @param {number|string} params.exp - 署名の有効期限
     * @param {string} params.signature - HMAC-SHA256 署名
     * @param {import('../NyaitterClient.cjs').RequestOptions} [options]
     * @returns {Promise<{ valid: boolean }>}
     */
    verifyHandoff(params: {
        userId: number | string;
        notificationId: number | string;
        type: string;
        targetId: number | string;
        exp: number | string;
        signature: string;
    }, options?: import('../NyaitterClient.cjs').RequestOptions): Promise<{
        valid: boolean;
    }>;
    /**
     * PushSubscription の登録を解除します。
     *
     * @param {string} endpoint - 登録解除する購読エンドポイント URL
     * @param {import('../NyaitterClient.cjs').RequestOptions} [options]
     * @returns {Promise<{ success: boolean }>}
     */
    unsubscribe(endpoint: string, options?: import('../NyaitterClient.cjs').RequestOptions): Promise<{
        success: boolean;
    }>;
}
