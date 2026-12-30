/**
 * 投稿 API
 * 投稿の作成・取得・編集・削除・いいね・スター・リポスト・検索・トレンドなどを行います。
 */
export class PostsAPI {
  /** @param {import('../NyaitterClient.js').NyaitterClient} client */
  constructor(client) {
    this._client = client;
  }

  /**
   * 最新投稿一覧を取得します。
   * @param {{tab?: 'foryou'|'following'|'friends'|'announce', limit?: number, offset?: number, beforeId?: number, sinceId?: number, cursor?: string, order?: string}} [params]
   */
  list({ tab, limit, offset, beforeId, sinceId, cursor, order } = {}) {
    return this._client._get('/posts', { tab, limit, offset, before_id: beforeId, since_id: sinceId, cursor, order });
  }

  /**
   * 投稿のアクティビティを取得します。
   * @param {number} postId
   */
  getActivity(postId) {
    return this._client._get(`/posts/${encodeURIComponent(postId)}/activity`);
  }

  /**
   * 投稿にいいねしたユーザーを取得します。
   * @param {number} postId
   * @param {{limit?: number, offset?: number}} [params]
   */
  getLikes(postId, { limit = 50, offset } = {}) {
    return this._client._get(`/posts/${encodeURIComponent(postId)}/likes`, { limit, offset });
  }

  /**
   * 投稿を低評価します。
   * @param {number} postId
   */
  dislike(postId) {
    return this._client._post(`/posts/${encodeURIComponent(postId)}/dislike`, {});
  }

  /**
   * 管理者として投稿を削除します。
   * @param {number} postId
   */
  adminDelete(postId) {
    return this._client._delete(`/posts/admin/${encodeURIComponent(postId)}`);
  }

  /**
   * タイムラインの投稿一覧を取得します。
   *
   * @param {object} [params]
   * @param {'foryou'|'following'|'friends'|'announce'} [params.tab='foryou'] - タブ
   * @param {number} [params.limit=20] - 取得件数
   * @param {number} [params.offset=0] - 取得開始位置
   * @param {number} [params.beforeId] - このID以前の投稿を取得
   * @param {string} [params.cursor] - キーセットカーソル
   * @returns {Promise<{ posts: object[], has_more?: boolean, next_cursor?: any }>}
   *
   * @example
   * const { posts } = await client.posts.getTimeline({ tab: 'following' });
   */
  getTimeline({ tab = 'foryou', limit = 20, offset = 0, beforeId, cursor } = {}) {
    return this._client._get('/posts/page', {
      mode: 'timeline',
      tab,
      limit,
      offset,
      before_id: beforeId,
      ...(cursor !== undefined && cursor !== null ? { cursor } : {}),
    });
  }

  /**
   * おすすめ投稿一覧を取得します。
   *
   * @param {object} [params]
   * @param {number} [params.limit=20] - 取得件数
   * @param {number} [params.offset=0] - 取得開始位置
   * @param {number} [params.beforeId] - このID以前の投稿を取得
   * @param {string} [params.cursor] - キーセットカーソル
   * @returns {Promise<{ posts: object[], has_next?: boolean, next_cursor?: any }>}
   */
  getRecommended({ limit = 20, offset = 0, beforeId, cursor } = {}) {
    return this._client._get('/posts/recommended', {
      limit,
      offset,
      before_id: beforeId,
      ...(cursor !== undefined && cursor !== null ? { cursor } : {}),
    });
  }

  /**
   * 表示中のおすすめ一覧に追加できる新しい投稿を取得します。
   *
   * @param {object} [params]
   * @param {number} [params.limit=30] - 取得件数 (1–100)
   * @param {number[]} [params.presentIds] - 表示中の投稿 ID (最大1024件)
   * @param {{id: number, ageSeconds: number}[]} [params.seen] - 閲覧した投稿と経過秒数 (最大256件)
   * @param {import('../NyaitterClient.js').RequestOptions} [options]
   * @returns {Promise<{ posts: import('../models.js').Post[], has_more: boolean, next_cursor: any, context?: any, meta?: any }>}
   */
  getRecommendedHead({ limit = 30, presentIds = [], seen = [] } = {}, options) {
    return this._client._post('/posts/recommended/head', {
      limit,
      present_ids: presentIds,
      seen: seen.map(({ id, ageSeconds }) => ({ id, age_seconds: ageSeconds })),
    }, undefined, options);
  }

  /**
   * トレンド投稿一覧を取得します。
   *
   * @param {object} [params]
   * @param {number} [params.limit=20] - 取得件数
   * @returns {Promise<{ posts: object[] }>}
   */
  getTrending({ limit = 20 } = {}) {
    return this._client._get('/posts/trending', { limit });
  }

  /**
   * トレンドハッシュタグ一覧を取得します。
   *
   * @param {object} [params]
   * @param {number} [params.limit=10] - 取得件数
   * @returns {Promise<{ trends: Array<{ tag: string, count: number }> }>}
   */
  getTrendingHashtags({ limit = 10 } = {}) {
    return this._client._get('/posts/trending-hashtags', { limit });
  }

  /**
   * ハッシュタグを前方一致で検索します。
   *
   * @param {object} [params]
   * @param {string} [params.query] - タグの先頭部分。先頭の # はあってもなくてもよい
   * @param {number} [params.limit=10] - 取得件数
   * @returns {Promise<{ hashtags: Array<{ tag_name: string, occurrence_count: number }> }>}
   */
  searchHashtags({ query, limit = 10 } = {}) {
    return this._client._get('/posts/hashtags/search', { q: query, limit });
  }

  /**
   * 投稿を検索します。
   *
   * @param {object} params
   * @param {string} params.query - キーワード、from:#1234、at:YYYY-MM-DD、since:/until:、has:media/links、is:reply/quote/repost を併用可能（日付は UTC）
   * @param {number} [params.limit=20] - 取得件数
   * @param {number} [params.offset=0] - 取得開始位置
   * @param {number} [params.beforeId] - このID以前の投稿を取得
   * @param {string} [params.cursor] - キーセットカーソル
   * @returns {Promise<{ posts: object[], has_next?: boolean, next_cursor?: any }>}
   *
   * `query` に `to:`、`has:image`、`has:video`、`lang:` を含められます。
   *
   * @example
   * const { posts } = await client.posts.search({ query: 'ねこ' });
   */
  search(params) {
    const { query, limit = 20, offset = 0, beforeId, cursor } = params ?? {};
    return this._client._get('/posts/search', {
      q: query,
      limit,
      offset,
      before_id: beforeId,
      ...(cursor !== undefined && cursor !== null ? { cursor } : {}),
    });
  }

  /**
   * タイムライン・おすすめ・検索・プロフィール等の投稿ページを汎用取得します。
   *
   * @param {object} [params]
   * @param {'timeline'|'recommended'|'search'|'profile'|'ids'} [params.mode='timeline'] - ページモード
   * @param {'foryou'|'following'|'friends'|'announce'} [params.tab='foryou'] - タイムライン時のタブ
   * @param {string} [params.query] - 検索クエリ
   * @param {number} [params.userId] - ユーザーID
   * @param {'all'|'posts_only'|'replies_only'} [params.subType='all'] - プロフィール絞り込み
   * @param {number} [params.pinId] - 固定投稿ID
   * @param {number[]|string} [params.ids] - 投稿IDリスト
   * @param {number} [params.limit=30] - 取得件数
   * @param {number} [params.offset=0] - 取得開始位置
   * @param {number} [params.beforeId] - カーソル
   * @param {string} [params.cursor] - キーセットカーソル
   * @param {'latest'|'oldest'|'recommended'} [params.order] - 並び順
   * @param {import('../NyaitterClient.js').RequestOptions} [options]
   * @returns {Promise<{ posts: object[], has_more: boolean, next_cursor: any, context?: any, meta?: any }>}
   */
  getPage({
    mode = 'timeline',
    tab = 'foryou',
    query,
    userId,
    subType = 'all',
    pinId,
    ids,
    limit = 30,
    offset = 0,
    beforeId,
    cursor,
    order,
  } = {}, options) {
    return this._client._get('/posts/page', {
      mode,
      tab,
      q: query,
      user_id: userId,
      sub_type: subType,
      pin_id: pinId,
      ids: Array.isArray(ids) ? ids.join(',') : ids,
      limit,
      offset,
      before_id: beforeId,
      order,
      ...(cursor !== undefined && cursor !== null ? { cursor } : {}),
    }, options);
  }

  /**
   * タイムラインの投稿 ID 一覧のみを軽量に取得します。
   *
   * @param {object} [params]
   * @param {'foryou'|'following'|'friends'|'announce'} [params.tab='foryou'] - タブ
   * @param {number} [params.limit=30] - 取得件数
   * @param {number} [params.offset=0] - 取得開始位置
   * @param {string} [params.cursor] - キーセットカーソル
   * @returns {Promise<{ ids: number[], has_more: boolean, next_cursor?: string }>}
   */
  getIds({ tab = 'foryou', limit = 30, offset = 0, cursor } = {}) {
    return this._client._get('/posts/ids', {
      tab,
      limit,
      offset,
      ...(cursor !== undefined && cursor !== null ? { cursor } : {}),
    });
  }

  /**
   * 投稿を取得します。
   *
   * @param {number} postId - 投稿 ID
   * @returns {Promise<{ post: object }>}
   *
   * @example
   * const { post } = await client.posts.get(123);
   */
  get(postId) {
    return this._client._get(`/posts/${postId}`);
  }

  /**
   * 投稿の詳細閲覧を記録します。本文は返りません。
   *
   * @param {number} postId - 投稿 ID
   * @returns {Promise<void>}
   */
  trackDetailView(postId) {
    return this._client._post(`/posts/${postId}/detail-view`, {});
  }

  /**
   * 投稿のリプライ一覧を取得します。
   *
   * @param {number} postId - 投稿 ID
   * @param {object} [params]
   * @param {number} [params.limit=20] - 取得件数
   * @param {number} [params.offset=0] - 取得開始位置
   * @param {string} [params.cursor] - キーセットカーソル
   * @param {'latest'|'popular'|'related'} [params.order] - 並び順
   * @returns {Promise<{ replies: object[], has_more: boolean, next_cursor?: string|null, offset: number, limit: number }>}
   */
  getReplies(postId, { limit = 20, offset = 0, cursor, order } = {}) {
    return this._client._get(`/posts/${postId}/replies`, {
      limit,
      offset,
      ...(cursor !== undefined && cursor !== null ? { cursor } : {}),
      ...(order !== undefined && order !== null ? { order } : {}),
    });
  }

  /**
   * 投稿のスレッドを取得します。
   *
   * @param {number} postId - 投稿 ID
   * @param {object} [params]
   * @param {number} [params.limit=50] - 取得件数
   * @param {number} [params.offset=0] - 取得開始位置
   * @param {string} [params.order] - 一覧の先頭ページの並び順（related／latest／popular）
   * @param {number} [params.list_limit] - 一覧の先頭ページの件数
   * @returns {Promise<{ post: object, replies: object[], list_page: object, has_more: boolean, offset: number, limit: number }>}
   */
  getThread(postId, { limit = 50, offset = 0, order, list_limit } = {}) {
    return this._client._get(`/posts/${postId}/thread`, { limit, offset, order, list_limit });
  }

  /**
   * 投稿の関連ポスト一覧を取得します。
   *
   * @param {number} postId - 投稿 ID
   * @param {object} [params]
   * @param {number} [params.limit=30] - 取得件数
   * @param {number} [params.offset=0] - 取得開始位置（cursor を渡すときは使いません）
   * @param {string} [params.cursor] - 続きのカーソル
   * @returns {Promise<{ posts: object[], has_more: boolean, next_cursor: string, offset: number, limit: number }>}
   */
  getRelated(postId, { limit = 30, offset = 0, cursor } = {}) {
    return this._client._get(`/posts/${postId}/related`, {
      limit,
      ...(cursor ? { cursor } : { offset }),
    });
  }

  /**
   * 投稿の引用ポスト一覧を取得します。
   *
   * @param {number} postId - 投稿 ID
   * @param {object} [params]
   * @param {number} [params.limit=20] - 取得件数
   * @param {number} [params.offset=0] - 互換用（Serverは無視します。ページング不可）
   * @returns {Promise<{ quotes: object[] }>}
   */
  getQuotes(postId, { limit = 20, offset = 0 } = {}) {
    return this._client._get(`/posts/${postId}/quotes`, { limit });
  }

  /**
   * 新しい投稿を作成します。
   *
   * @param {object} params
   * @param {string} [params.content] - 投稿本文
   * @param {number} [params.replyToId] - 返信先の投稿 ID
   * @param {number} [params.quoteId] - 引用・リポストする投稿 ID
   * @param {Array<object>} [params.attachments] - 添付ファイル/投票一覧。画像の代替テキストは alt に指定します。
   * @param {boolean} [params.mask=false] - 閲覧注意マスクフラグ
   * @param {string} [params.maskReason] - 閲覧注意マスクの理由
   * @param {boolean} [params.lock=false] - フォロワー限定公開フラグ
   * @param {boolean} [params.announcement=false] - アナウンス投稿フラグ
   * @param {string} [params.groupId] - グループ内投稿時のグループID
   * @param {boolean} [params.groupAnnouncement=false] - グループ内アナウンスフラグ
   * @param {'everyone'|'following'|'mentioned_only'} [params.replyControl='everyone'] - 返信可能範囲
   * @param {number} [params.postAsUserId] - インポスター等の代理投稿ユーザーID
   * @param {string|null} [params.scheduledAt] - 投稿日時
   * @param {'public'|'followers'|'mutual'|'private'} [params.visibility] - 公開範囲
   * @param {boolean} [params.isArticle] - 長文記事として投稿する
   * @param {string|null} [params.articleTitle] - 記事のタイトル
   * @param {string} [params.clientNonce] - 投稿の重複防止キー。省略時は自動生成します
   * @param {object} [options]
   * @param {AbortSignal} [options.signal] - 送信を中断するシグナル
   * @returns {Promise<{ success: boolean, queued: boolean, action_id?: string }>}
   *
   * @example
   * // 通常投稿
   * await client.posts.create({ content: 'こんにちは！' });
   */
  create({
    content,
    replyToId,
    quoteId,
    attachments,
    mask = false,
    maskReason,
    lock = false,
    announcement = false,
    groupId,
    groupAnnouncement = false,
    replyControl = 'everyone',
    postAsUserId,
    scheduledAt,
    clientNonce,
    visibility,
    isArticle,
    articleTitle,
  } = {}, options) {
    const nonce = clientNonce
      || (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`);
    return this._client._post('/posts', {
      content,
      reply_to: replyToId,
      repost_to: quoteId,
      attachments,
      mask: Boolean(mask),
      mask_reason: maskReason,
      lock: Boolean(lock),
      announcement: Boolean(announcement),
      group_id: groupId,
      group_announcement: Boolean(groupAnnouncement),
      reply_control: replyControl,
      post_as_user_id: postAsUserId,
      scheduled_at: scheduledAt,
      client_nonce: nonce,
      visibility,
      isArticle,
      articleTitle,
    }, undefined, options);
  }

  /**
   * 投稿を編集・更新します。
   *
   * @param {number} postId - 投稿 ID
   * @param {object} params
   * @param {string} params.content - 更新後の投稿本文
   * @param {Array<object>} [params.attachments] - 添付ファイル。画像の代替テキストは alt に指定します。
   * @param {boolean} [params.mask] - 閲覧注意マスク
   * @param {string} [params.maskReason] - 閲覧注意マスクの理由
   * @param {boolean} [params.lock] - 鍵
   * @param {'everyone'|'following'|'mentioned_only'} [params.replyControl] - 返信可能範囲
   * @param {boolean} [params.isArticle] - 長文記事として保存する
   * @param {string|null} [params.articleTitle] - 記事のタイトル
   * @returns {Promise<{ success: boolean, queued: boolean, action_id?: string }>}
   */
  update(postId, params) {
    const { content, attachments, mask, maskReason, lock, replyControl, isArticle, articleTitle } = params ?? {};
    return this._client._put(`/posts/${encodeURIComponent(postId)}`, {
      content,
      attachments,
      mask,
      mask_reason: maskReason,
      lock,
      reply_control: replyControl,
      isArticle,
      articleTitle,
    });
  }

  /**
   * `update()` のエイリアスです。
   * @param {number} postId
   * @param {Parameters<PostsAPI['update']>[1]} params
   */
  edit(postId, params) {
    return this.update(postId, params);
  }

  /**
   * 投稿を削除します。
   *
   * @param {number} postId - 削除する投稿 ID
   * @returns {Promise<{ success: boolean, queued: boolean, action_id?: string }>}
   */
  delete(postId) {
    return this._client._delete(`/posts/${postId}`);
  }

  /**
   * 投稿にいいねをつけます。
   *
   * @param {number} postId - いいねする投稿 ID
   * @returns {Promise<{ success: boolean, liked: boolean, count: number, updated_likes: number[] }>}
   */
  like(postId) {
    return this._client._post(`/posts/${postId}/like`, {});
  }

  /**
   * 投稿のいいねを取り消します。
   *
   * @param {number} postId - いいねを取り消す投稿 ID
   * @returns {Promise<{ success: boolean, liked: boolean, count: number, updated_likes: number[] }>}
   */
  unlike(postId) {
    return this.like(postId);
  }

  /**
   * 投稿をスターします。
   *
   * @param {number} postId - スターする投稿 ID
   * @returns {Promise<{ success: boolean, starred: boolean, count: number, updated_stars: number[] }>}
   */
  star(postId) {
    return this._client._post(`/posts/${postId}/star`, {});
  }

  /**
   * 投稿のスターを取り消します。
   *
   * @param {number} postId - スターを取り消す投稿 ID
   * @returns {Promise<{ success: boolean, starred: boolean, count: number, updated_stars: number[] }>}
   */
  unstar(postId) {
    return this.star(postId);
  }

  /**
   * 投稿をリポストします。
   *
   * @param {number} postId - リポストする投稿 ID
   * @returns {Promise<{ success: boolean, post: object }>}
   */
  repost(postId) {
    return this._client._post(`/posts/${postId}/repost`, {});
  }

  /**
   * リポストを取り消します。
   *
   * @param {number} repostPostId - 削除するリポスト投稿の ID
   * @returns {Promise<{ success: boolean }>}
   */
  unrepost(repostPostId) {
    return this.delete(repostPostId);
  }

  /**
   * 指定した投稿のリポスト一覧を取得します。
   *
   * @param {number} postId - 投稿 ID
   * @param {object} [params]
   * @param {number} [params.limit=50] - 取得件数
   * @param {number} [params.offset]
   * @returns {Promise<{ reposts: object[] }>}
   */
  getReposts(postId, { limit = 50, offset } = {}) {
    return this._client._get(`/posts/${postId}/reposts`, { limit, offset });
  }

  /**
   * 投稿をプロフィールにピン留め / 解除します。
   *
   * @param {number} postId - ピン留めする投稿 ID
   * @returns {Promise<{ success: boolean, pinned: boolean, pin_id: number|null }>}
   */
  pin(postId) {
    return this._client._post(`/posts/${postId}/pin`, {});
  }

  /**
   * 複数の投稿 ID を一括で詳細データに変換します。
   *
   * @param {number[]} postIds - 取得する投稿 ID 配列
   * @returns {Promise<{ posts: object[] }>}
   */
  hydrate(postIds) {
    return this._client._post('/posts/hydrate', { post_ids: postIds });
  }

  /**
   * 複数の投稿 ID のメトリクスを一括取得します。
   *
   * @param {number[]} postIds - 投稿 ID 配列
   * @returns {Promise<{ metrics: import('../models.js').PostMetrics[] }>}
   */
  getMetrics(postIds) {
    return this._client._post('/posts/metrics', { post_ids: postIds });
  }
}
