/**
 * Web Push 通知 API
 * ブラウザプッシュ通知の公開鍵取得・購読登録・購読解除を行います。
 */
export class PushAPI {
  /** @param {import('../NyaitterClient.js').NyaitterClient} client */
  constructor(client) {
    this._client = client;
  }

  /**
   * Web Push 通知のサーバー設定を取得します。
   *
   * @returns {Promise<{ enabled: boolean, vapid_public_key: string|null, subscription_count: number }>}
   */
  getConfig() {
    return this._client._get('/push/config');
  }

  /**
   * ブラウザの PushSubscription をサーバーに登録します。
   *
   * @param {object} params
   * @param {PushSubscription|object} params.subscription - ブラウザの PushSubscription オブジェクト
   * @param {import('../NyaitterClient.js').RequestOptions} [options]
   * @returns {Promise<{ success: boolean }>}
   */
  subscribe(params, options) {
    const { subscription } = params ?? {};
    const subObj =
      subscription && 'toJSON' in subscription && typeof subscription.toJSON === 'function'
        ? subscription.toJSON()
        : subscription;
    return this._client._post('/push/subscriptions', { subscription: subObj }, undefined, options);
  }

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
   * @param {import('../NyaitterClient.js').RequestOptions} [options]
   * @returns {Promise<{ valid: boolean }>}
   */
  verifyHandoff(params, options) {
    const { userId, notificationId, type, targetId, exp, signature } = params ?? {};
    return this._client._post('/push/handoff/verify', {
      user_id: userId,
      notification_id: notificationId,
      type,
      target_id: targetId,
      exp,
      signature,
    }, undefined, options);
  }

  /**
   * PushSubscription の登録を解除します。
   *
   * @param {string} endpoint - 登録解除する購読エンドポイント URL
   * @param {import('../NyaitterClient.js').RequestOptions} [options]
   * @returns {Promise<{ success: boolean }>}
   */
  unsubscribe(endpoint, options) {
    return this._client._delete('/push/subscriptions', { endpoint }, undefined, options);
  }
}
