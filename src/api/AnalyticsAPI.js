export class AnalyticsAPI {
  /** @param {import('../NyaitterClient.js').NyaitterClient} client */
  constructor(client) {
    this._client = client;
  }

  /** @param {{ days?: 7 | 28 }} [params] */
  overview(params) {
    return this._client._get('/analytics/overview', params);
  }

  /** @param {{ days?: 7 | 28, limit?: number }} [params] */
  posts(params) {
    return this._client._get('/analytics/posts', params);
  }
}
