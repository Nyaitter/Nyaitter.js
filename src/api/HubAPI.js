/**
 * Hub API
 * 絵文字セットとテーマの取得・投稿・いいね、Pocket の管理を行います。
 */
export class HubAPI {
  /** @param {import('../NyaitterClient.js').NyaitterClient} client */
  constructor(client) {
    this._client = client;
  }

  /**
   * テーマを1件取得します。
   * @param {string} themeId - テーマ ID
   * @returns {Promise<{ theme: object }>}
   */
  getTheme(themeId) {
    return this._client._get(`/hub/themes/${encodeURIComponent(themeId)}`);
  }

  /**
   * 公開されている絵文字セット一覧を取得します。
   * @param {object} [params]
   * @param {string} [params.q] - 検索語
   * @param {string} [params.sort] - 並び順
   * @param {number} [params.limit] - 取得件数
   * @param {number} [params.offset] - 取得開始位置
   * @returns {Promise<{ sets: object[], has_more: boolean }>}
   */
  listEmojiSets({ q, sort, limit, offset } = {}) {
    return this._client._get('/hub/emoji-sets', { q, sort, limit, offset });
  }

  /**
   * 公開されているテーマ一覧を取得します。
   * @param {object} [params]
   * @param {string} [params.q] - 検索語
   * @param {string} [params.sort] - 並び順
   * @param {number} [params.limit] - 取得件数
   * @param {number} [params.offset] - 取得開始位置
   * @returns {Promise<{ themes: object[], has_more: boolean }>}
   */
  listThemes({ q, sort, limit, offset } = {}) {
    return this._client._get('/hub/themes', { q, sort, limit, offset });
  }

  /**
   * 自分の絵文字セット一覧を取得します。
   * @param {object} [params]
   * @param {string} [params.q] - 検索語
   * @param {number} [params.limit] - 取得件数
   * @param {number} [params.offset] - 取得開始位置
   * @returns {Promise<{ sets: object[], has_more: boolean }>}
   */
  listMyEmojiSets({ q, limit, offset } = {}) {
    return this._client._get('/hub/me/emoji', { q, limit, offset });
  }

  /**
   * 自分のテーマ一覧を取得します。
   * @param {object} [params]
   * @param {string} [params.q] - 検索語
   * @param {number} [params.limit] - 取得件数
   * @param {number} [params.offset] - 取得開始位置
   * @returns {Promise<{ themes: object[], has_more: boolean }>}
   */
  listMyThemes({ q, limit, offset } = {}) {
    return this._client._get('/hub/me/theme', { q, limit, offset });
  }

  /**
   * いいねした絵文字セット一覧を取得します。
   * @param {object} [params]
   * @param {string} [params.q] - 検索語
   * @param {number} [params.limit] - 取得件数
   * @param {number} [params.offset] - 取得開始位置
   * @returns {Promise<{ sets: object[], has_more: boolean }>}
   */
  listLikedEmojiSets({ q, limit, offset } = {}) {
    return this._client._get('/hub/me/emoji/liked', { q, limit, offset });
  }

  /**
   * いいねしたテーマ一覧を取得します。
   * @param {object} [params]
   * @param {string} [params.q] - 検索語
   * @param {number} [params.limit] - 取得件数
   * @param {number} [params.offset] - 取得開始位置
   * @returns {Promise<{ themes: object[], has_more: boolean }>}
   */
  listLikedThemes({ q, limit, offset } = {}) {
    return this._client._get('/hub/me/theme/liked', { q, limit, offset });
  }

  /**
   * Pocket に入れた絵文字セット一覧を取得します。
   * @param {object} [params]
   * @param {string} [params.q] - 検索語
   * @param {string} [params.sort] - 並び順
   * @param {number} [params.limit] - 取得件数
   * @param {number} [params.offset] - 取得開始位置
   * @returns {Promise<{ sets: object[], has_more: boolean }>}
   */
  listPocketEmojiSets({ q, sort, limit, offset } = {}) {
    return this._client._get('/hub/me/pocket/emoji', { q, sort, limit, offset });
  }

  /**
   * 絵文字セットへいいねを付け外しします。
   * @param {string} setId - 絵文字セット ID
   * @returns {Promise<{ set: object }>}
   */
  toggleEmojiSetLike(setId) {
    return this._client._post(`/hub/emoji-sets/${encodeURIComponent(setId)}/like`, {});
  }

  /**
   * テーマへいいねを付け外しします。
   * @param {string} themeId - テーマ ID
   * @returns {Promise<{ theme: object }>}
   */
  toggleThemeLike(themeId) {
    return this._client._post(`/hub/themes/${encodeURIComponent(themeId)}/like`, {});
  }

  /**
   * 絵文字セットを投稿します。
   * @param {object} payload - セットの内容
   * @returns {Promise<{ set: object }>}
   */
  createEmojiSet(payload) {
    return this._client._post('/hub/emoji-sets', payload);
  }

  /**
   * 絵文字セットを更新します。
   * @param {string} setId - 絵文字セット ID
   * @param {object} payload - セットの内容
   * @returns {Promise<{ set: object }>}
   */
  updateEmojiSet(setId, payload) {
    return this._client._put(`/hub/emoji-sets/${encodeURIComponent(setId)}`, payload);
  }

  /**
   * 絵文字セットを削除します。
   * @param {string} setId - 絵文字セット ID
   * @returns {Promise<object>}
   */
  deleteEmojiSet(setId) {
    return this._client._delete(`/hub/emoji-sets/${encodeURIComponent(setId)}`);
  }

  /**
   * テーマを投稿します。
   * @param {object} payload - テーマの内容
   * @returns {Promise<{ theme: object }>}
   */
  createTheme(payload) {
    return this._client._post('/hub/themes', payload);
  }

  /**
   * テーマを更新します。
   * @param {string} themeId - テーマ ID
   * @param {object} payload - テーマの内容
   * @returns {Promise<{ theme: object }>}
   */
  updateTheme(themeId, payload) {
    return this._client._put(`/hub/themes/${encodeURIComponent(themeId)}`, payload);
  }

  /**
   * テーマを削除します。
   * @param {string} themeId - テーマ ID
   * @returns {Promise<object>}
   */
  deleteTheme(themeId) {
    return this._client._delete(`/hub/themes/${encodeURIComponent(themeId)}`);
  }

  /**
   * ID の一覧から絵文字セットをまとめて取得します。
   * @param {string[]} ids - 絵文字セット ID の一覧
   * @returns {Promise<{ sets: object[] }>}
   */
  lookupEmojiSets(ids) {
    return this._client._post('/hub/emoji-sets/lookup', { ids });
  }

  /**
   * Pocket に入れた絵文字セットの ID 一覧を取得します。
   * @returns {Promise<{ set_ids: string[] }>}
   */
  getPocket() {
    return this._client._get('/hub/me/pocket');
  }

  /**
   * 絵文字セットを Pocket へ追加します。
   * @param {string[]} setIds - 絵文字セット ID の一覧
   * @returns {Promise<{ set_ids: string[] }>}
   */
  addPocket(setIds) {
    return this._client._post('/hub/me/pocket', { set_ids: setIds });
  }

  /**
   * 絵文字セットを Pocket から外します。
   * @param {string} setId - 絵文字セット ID
   * @returns {Promise<{ set_ids: string[] }>}
   */
  removePocket(setId) {
    return this._client._delete(`/hub/me/pocket/${encodeURIComponent(setId)}`);
  }
}
