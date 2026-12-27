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
    return this._client._get(listPath(id) + '/members', page);
  }

  /** @param {string} id @param {number} userId */
  addMember(id, userId) {
    return this._client._put(listPath(id) + '/members/' + encodeURIComponent(userId), {});
  }

  /** @param {string} id @param {number} userId */
  removeMember(id, userId) {
    return this._client._delete(listPath(id) + '/members/' + encodeURIComponent(userId));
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
