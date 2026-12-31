/** @typedef {{ limit?: number, cursor?: string }} ListPage */
/** @typedef {{ name: string, isPrivate?: boolean }} ListFields */

export class ListsAPI {
  /** @param {import('../NyaitterClient.js').NyaitterClient} client */
  constructor(client) {
    this._client = client;
  }

  /** @param {ListPage & { ownerId?: number }} [params] */
  list({ ownerId, ...page } = {}) {
    return this._client._get('/lists', { ...page, owner_id: ownerId });
  }

  /** @param {ListPage} [page] */
  subscriptions(page) {
    return this._client._get('/lists/subscriptions', page);
  }

  /** @param {ListFields} fields */
  create({ name, isPrivate }) {
    return this._client._post('/lists', { name, is_private: isPrivate });
  }

  /** @param {string} id */
  get(id) {
    return this._client._get(listPath(id));
  }

  /** @param {string} id @param {Partial<ListFields>} fields */
  update(id, { name, isPrivate }) {
    return this._client._patch(listPath(id), { name, is_private: isPrivate });
  }

  /** @param {string} id */
  delete(id) {
    return this._client._delete(listPath(id));
  }

  /** @param {string} id @param {ListPage} [page] */
  members(id, page) {
    return this._client._get(membersPath(id), page);
  }

  /**
   * @param {string} id
   * @param {number[]} userIds
   * @param {import('../NyaitterClient.js').RequestOptions} [options]
   * @returns {Promise<{member_ids: number[]}>}
   */
  async matchMembers(id, userIds, options) {
    if (userIds.length > 100 || !userIds.every(n => Number.isInteger(n) && n > 0 && n <= 2147483647)) {
      throw new RangeError('Invalid member IDs');
    }
    if (!userIds.length) return { member_ids: [] };
    const ids = new Set(userIds);
    const data = await this._client._get(membersPath(id) + '/match', { ids: [...ids] }, { ...options, cache: 'no-store' });
    if (!Array.isArray(data?.member_ids) || !data.member_ids.every(/** @param {number} n */ n => ids.has(n))) {
      throw new TypeError('Invalid membership response');
    }
    return data;
  }

  /** @param {string} id @param {number} userId */
  addMember(id, userId) {
    return this._client._put(membersPath(id, userId), {});
  }

  /** @param {string} id @param {number} userId */
  removeMember(id, userId) {
    return this._client._delete(membersPath(id, userId));
  }

  /** @param {string} id */
  subscribe(id) {
    return this._client._put(listPath(id) + '/subscription', {});
  }

  /** @param {string} id */
  unsubscribe(id) {
    return this._client._delete(listPath(id) + '/subscription');
  }

  /** @param {string} id @param {ListPage} [page] */
  timeline(id, page) {
    return this._client._get(listPath(id) + '/timeline', page);
  }
}

/** @param {string} id */
function listPath(id) {
  return '/lists/' + encodeURIComponent(id);
}

/** @param {string} id @param {number} [userId] */
function membersPath(id, userId) {
  const path = listPath(id) + '/members';
  return userId === undefined ? path : path + '/' + encodeURIComponent(userId);
}
