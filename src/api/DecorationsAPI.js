/**
 * 装飾API
 * 本文を、指定した方向に合わせて装飾します。
 */
export class DecorationsAPI {
  /** @param {import('../NyaitterClient.js').NyaitterClient} client */
  constructor(client) {
    this._client = client;
  }

  /**
   * 本文を装飾します。
   *
   * @param {object} params
   * @param {string} params.text - 装飾する本文
   * @param {string} params.direction - 調整方向
   * @param {{ name: string, format: string }[]} params.decorations - 使える装飾の一覧
   * @returns {Promise<{ text: string }>}
   */
  decorate(params) {
    const { text, direction, decorations } = params ?? {};
    return this._client._post('/decorations', { text, direction, decorations });
  }
}
