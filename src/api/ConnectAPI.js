/** NyaitterConnect のインスタンスを操作します。 */
export class ConnectAPI {
  /** @param {import('../NyaitterClient.js').NyaitterClient} client */
  constructor(client) {
    this._client = client;
  }

  /** P2P接続用の接続設定を取得します。 */
  getIceServers() {
    return this._client._get('/connect/ice-servers');
  }

  /** @param {{query?: string, ref?: string, tag?: string, limit?: number, offset?: number}} [options] - 自分が参加できるインスタンスだけが返ります */
  list({ query, ref, tag, limit = 20, offset = 0 } = {}) {
    return this._client._get('/connect/instances', { query, ref, tag, limit, offset });
  }

  /** @param {{limit?: number, offset?: number}} [options] */
  getMine({ limit = 50, offset = 0 } = {}) {
    return this._client._get('/connect/instances/mine', { limit, offset });
  }

  /** @param {{name: string, ref?: string, type?: 'public'|'follower'|'friend'|'invite'|'group', groupId?: string, tags?: string[], memory?: string, maxParticipants?: number}} params - group 種類の場合は groupId も必要です */
  create(params) {
    const { name, ref, type, groupId, tags, memory, maxParticipants } = params ?? {};
    return this._client._post('/connect/instances', { name, ref, type, group_id: groupId, tags, memory, max_participants: maxParticipants });
  }

  /** @param {string} instanceId */
  get(instanceId) {
    return this._client._get(`/connect/instances/${encodeURIComponent(instanceId)}`);
  }

  /**
   * @param {string} instanceId
   * @param {{name?: string, ref?: string, type?: 'public'|'follower'|'friend'|'invite'|'group', groupId?: string, tags?: string[], maxParticipants?: number}} [options]
   */
  update(instanceId, { name, ref, type, groupId, tags, maxParticipants } = {}) {
    return this._client._patch(`/connect/instances/${encodeURIComponent(instanceId)}`, { name, ref, type, group_id: groupId, tags, max_participants: maxParticipants });
  }

  /** @param {string} instanceId */
  getMemory(instanceId) {
    return this._client._get(`/connect/instances/${encodeURIComponent(instanceId)}/memory`);
  }

  /**
   * @param {string} instanceId
   * @param {string|null} memory
   */
  setMemory(instanceId, memory) {
    return this._client._put(`/connect/instances/${encodeURIComponent(instanceId)}/memory`, { memory });
  }

  /** @param {string} instanceId */
  end(instanceId) {
    return this._client._delete(`/connect/instances/${encodeURIComponent(instanceId)}`);
  }

  /** @param {string} instanceId */
  join(instanceId) {
    return this._client._post(`/connect/instances/${encodeURIComponent(instanceId)}/join`, {});
  }

  /** @param {string} instanceId */
  leave(instanceId) {
    return this._client._post(`/connect/instances/${encodeURIComponent(instanceId)}/leave`, {});
  }

  /**
   * @param {string} instanceId
   * @param {number|string} userId
   */
  removeParticipant(instanceId, userId) {
    return this._client._delete(`/connect/instances/${encodeURIComponent(instanceId)}/participants/${encodeURIComponent(userId)}`);
  }

  /**
   * 招待制のインスタンスへユーザーを招待します。
   * @param {string} instanceId
   * @param {Array<number|string>} userIds
   */
  invite(instanceId, userIds) {
    return this._client._post(`/connect/instances/${encodeURIComponent(instanceId)}/invites`, { user_ids: userIds });
  }

  /**
   * @param {string} instanceId
   * @param {number|string} userId
   */
  removeInvite(instanceId, userId) {
    return this._client._delete(`/connect/instances/${encodeURIComponent(instanceId)}/invites/${encodeURIComponent(userId)}`);
  }
}
