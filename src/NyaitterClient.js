/**
 * NyaitterClient - Nyaitter API を JavaScript から簡単に使うための統合クライアント
 *
 * Bot トークンまたは NyaitterAuth アクセストークンを指定して初期化します。
 *
 * @example
 * const client = new NyaitterClient({
 *   baseUrl: 'https://nyaitter.example.com/server',
 *   token: 'bot_xxxxxxxxxxxxxxxx',
 * });
 *
 * // 投稿する
 * await client.posts.create({ content: 'こんにちは！' });
 */

import { SDK_VERSION } from './version.js';
import { AuthAPI } from './api/AuthAPI.js';
import { ListsAPI } from './api/ListsAPI.js';
import { BookmarkFoldersAPI } from './api/BookmarkFoldersAPI.js';
import { AnalyticsAPI } from './api/AnalyticsAPI.js';
import { PostsAPI } from './api/PostsAPI.js';
import { NotesAPI } from './api/NotesAPI.js';
import { PollsAPI } from './api/PollsAPI.js';
import { UsersAPI } from './api/UsersAPI.js';
import { DmAPI } from './api/DmAPI.js';
import { CallsAPI } from './api/CallsAPI.js';
import { ConnectAPI } from './api/ConnectAPI.js';
import { NotificationsAPI } from './api/NotificationsAPI.js';
import { GroupsAPI } from './api/GroupsAPI.js';
import { UploadsAPI } from './api/UploadsAPI.js';
import { RankingAPI } from './api/RankingAPI.js';
import { ReportsAPI } from './api/ReportsAPI.js';
import { AppealsAPI } from './api/AppealsAPI.js';
import { VerificationAPI } from './api/VerificationAPI.js';
import { ImpostersAPI } from './api/ImpostersAPI.js';
import { PushAPI } from './api/PushAPI.js';
import { RulesAPI } from './api/RulesAPI.js';
import { UrlCardsAPI } from './api/UrlCardsAPI.js';
import { OEmbedAPI } from './api/OEmbedAPI.js';
import { UIAPI } from './api/UIAPI.js';
import { SystemAPI } from './api/SystemAPI.js';
import { NyaitterAuthAPI } from './api/NyaitterAuthAPI.js';
import { ExtensionsAPI } from './api/ExtensionsAPI.js';
import { TranslateAPI } from './api/TranslateAPI.js';
import { DecorationsAPI } from './api/DecorationsAPI.js';
import { HubAPI } from './api/HubAPI.js';
import { RealtimeClient } from './RealtimeClient.js';

/**
 * @typedef {object} RequestOptions
 * @property {unknown} [body]
 * @property {object} [query]
 * @property {Record<string, string>} [headers]
 * @property {AbortSignal} [signal]
 * @property {RequestCache} [cache]
 */

export class NyaitterClient {
  /**
   * @param {object} options
   * @param {string} options.baseUrl - Nyaitter サーバーの URL
   * @param {string|null} [options.token] - Bot トークンまたはアクセストークン
   * @param {string|null} [options.extensionKey] - 拡張 API キー（`client.extensions` 用）
   * @param {typeof fetch|null} [options.fetch] - カスタム fetch 関数
   * @param {any} [options.WebSocket] - カスタム WebSocket クラス
   */
  constructor({ baseUrl, token = null, extensionKey = null, fetch: customFetch = null, WebSocket: customWebSocket = null } = { baseUrl: '' }) {
    if (!baseUrl) throw new Error('baseUrl は必須です');

    this._baseUrl = baseUrl.replace(/\/+$/, '');
    this._token = token;
    this._extensionKey = extensionKey;
    this._fetch = customFetch || (globalThis.fetch ? globalThis.fetch.bind(globalThis) : null);
    this._WebSocket = customWebSocket || globalThis.WebSocket;

    if (typeof this._fetch !== 'function') {
      throw new Error('fetch 関数が見つかりません。Node.js 18+ または fetch ポリフィルが必要です。');
    }

    this.auth = new AuthAPI(this);
    this.posts = new PostsAPI(this);
    this.analytics = new AnalyticsAPI(this);
    this.bookmarkFolders = new BookmarkFoldersAPI(this);
    this.lists = new ListsAPI(this);
    this.notes = new NotesAPI(this);
    this.polls = new PollsAPI(this);
    this.users = new UsersAPI(this);
    this.dm = new DmAPI(this);
    this.calls = new CallsAPI(this);
    this.connect = new ConnectAPI(this);
    this.notifications = new NotificationsAPI(this);
    this.groups = new GroupsAPI(this);
    this.uploads = new UploadsAPI(this);
    this.ranking = new RankingAPI(this);
    this.reports = new ReportsAPI(this);
    this.appeals = new AppealsAPI(this);
    this.verification = new VerificationAPI(this);
    this.imposters = new ImpostersAPI(this);
    this.push = new PushAPI(this);
    this.rules = new RulesAPI(this);
    this.urlCards = new UrlCardsAPI(this);
    this.oembed = new OEmbedAPI(this);
    this.ui = new UIAPI(this);
    this.system = new SystemAPI(this);
    this.nyaitterAuth = new NyaitterAuthAPI(this);
    this.extensions = new ExtensionsAPI(this);
    this.translate = new TranslateAPI(this);
    this.decorations = new DecorationsAPI(this);
    this.hub = new HubAPI(this);
  }

  /**
   * アクセストークンを設定します。
   * @param {string|null} token
   */
  setToken(token) {
    this._token = token;
  }

  /**
   * 現在のアクセストークンを取得します。
   * @returns {string|null}
   */
  getToken() {
    return this._token;
  }

  /**
   * 拡張 API キーを設定します（`client.extensions` の既定キー）。
   * @param {string|null} extensionKey
   */
  setExtensionKey(extensionKey) {
    this._extensionKey = extensionKey;
  }

  /**
   * 現在の拡張 API キーを取得します。
   * @returns {string|null}
   */
  getExtensionKey() {
    return this._extensionKey;
  }

  /**
   * 認証中のユーザーの情報を取得します。
   * `client.users.getMe()` のエイリアスです。
   *
   * @returns {Promise<{ user: object, isBot: boolean, tokenType: string }>}
   */
  getMe() {
    return this.users.getMe();
  }

  /**
   * ユーザーオブジェクトまたはユーザー ID から、適切なアカウントアイコン URL を返します。
   *
   * @param {Record<string, unknown>|number|string} user - ユーザーオブジェクトまたはユーザー ID
   * @returns {string} アイコンの URL
   */
  getUserIconUrl(user) {
    return this.users.getIconUrl(user);
  }

  /**
   * グループオブジェクトまたはアイコン文字列から、適切なグループアイコン URL を返します。
   *
   * @param {Record<string, unknown>|string} group - グループオブジェクトまたはアイコン文字列
   * @returns {string} グループアイコンの URL
   */
  getGroupIconUrl(group) {
    return this.groups.getIconUrl(group);
  }

  /**
   * リアルタイムイベントを受信するためのクライアントを作成します。
   *
   * @param {object} [options]
   * @param {boolean} [options.autoReconnect=true] - 切断時の自動再接続
   * @param {number} [options.reconnectDelayMs=3000] - 再接続待機時間
   * @returns {RealtimeClient}
   */
  realtime(options = {}) {
    return new RealtimeClient(this, options);
  }

  /**
   * API リクエストを送信する内部メソッド。
   *
   * @param {string} method - HTTP メソッド
   * @param {string} path - エンドポイントのパス
   * @param {RequestOptions} [options]
   * @returns {Promise<any>}
   */
  async request(method, path, { body, query, headers = {}, signal, cache } = {}) {
    const response = await this.requestResponse(method, path, { body, query, headers, signal, cache });
    const data = await this._parseResponse(response);

    if (!response.ok) {
      const message =
        (typeof data === 'object' && (data?.error || data?.message)) ||
        `HTTP ${response.status} ${response.statusText || ''}`.trim();
      throw new NyaitterError(message, response.status, data);
    }

    return data;
  }

  /**
   * API リクエストをレスポンス情報付きで送信します。
   * @param {string} methodOrPath HTTP メソッド、または直接指定するエンドポイント
   * @param {string|(RequestOptions & {method?: string})} [pathOrOptions] エンドポイント、または GET 用オプション
   * @param {RequestOptions} [requestOptions]
   * @example
   * await client.requestResponse('/api/custom-endpoint');
   * @returns {Promise<Response>}
   */
  async requestResponse(methodOrPath, pathOrOptions = {}, requestOptions = {}) {
    const directEndpoint = typeof pathOrOptions === 'object' && pathOrOptions !== null;
    const method = directEndpoint ? (pathOrOptions.method || 'GET') : methodOrPath;
    const path = typeof pathOrOptions === 'string' ? pathOrOptions : methodOrPath;
    const { body, query, headers = {}, signal, cache } = directEndpoint ? pathOrOptions : requestOptions;
    const rawPath = path.startsWith('/') ? path : `/${path}`;
    let url;
    if (/^https?:\/\//i.test(path)) {
      url = new URL(path);
    } else {
      const base = new URL(this._baseUrl);
      const basePath = base.pathname.replace(/\/+$/, '');
      const requestPath = basePath && (rawPath === basePath || rawPath.startsWith(`${basePath}/`))
        ? rawPath.slice(basePath.length) || '/'
        : rawPath;
      url = new URL(`${base.origin}${basePath}${requestPath}`);
    }

    if (query && typeof query === 'object') {
      for (const [key, value] of Object.entries(query)) {
        if (value !== undefined && value !== null) {
          if (Array.isArray(value)) {
            url.searchParams.set(key, value.join(','));
          } else {
            url.searchParams.set(key, String(value));
          }
        }
      }
    }

    const isBinary =
      (typeof Blob !== 'undefined' && body instanceof Blob) ||
      (typeof ArrayBuffer !== 'undefined' && (body instanceof ArrayBuffer || ArrayBuffer.isView(body)));

    const reqHeaders = {
      ...headers,
    };

    if (!reqHeaders['X-Nyaitter-JS-Version'] && !reqHeaders['x-nyaitter-js-version']) {
      reqHeaders['X-Nyaitter-JS-Version'] = SDK_VERSION;
    }

    if (!reqHeaders['Accept'] && !reqHeaders['accept']) {
      reqHeaders['Accept'] = 'application/json';
    }

    if (body !== undefined && !isBinary && !reqHeaders['Content-Type'] && !reqHeaders['content-type']) {
      reqHeaders['Content-Type'] = 'application/json';
    }

    if (this._token && !reqHeaders['Authorization'] && !reqHeaders['authorization']) {
      reqHeaders['Authorization'] = `Bearer ${this._token}`;
    }

    /** @type {RequestInit} */
    const fetchOptions = {
      method,
      headers: reqHeaders,
      credentials: 'include',
      signal,
      // API 応答は状態で変わるため、HTTP キャッシュを使わない。
      cache: cache ?? 'no-store',
    };

    if (body !== undefined) {
      fetchOptions.body = typeof body === 'string' || isBinary ? /** @type {BodyInit} */ (body) : JSON.stringify(body);
    }

    return this._fetch(url.toString(), fetchOptions);
  }

  /** @param {Response} response */
  async _parseResponse(response) {
    let data;
    const contentType = response.headers?.get?.('content-type') || '';
    if (contentType.includes('application/json')) {
      data = await response.json();
    } else {
      const text = await response.text();
      try {
        data = JSON.parse(text);
      } catch {
        data = text;
      }
    }

    return data;
  }

  /**
   * @internal
   * @param {string} path
   * @param {object} [query]
   * @param {RequestOptions} [options]
   */
  _get(path, query, options) {
    return this.request('GET', path, { query, ...options });
  }

  /**
   * @internal
   * @param {string} path
   * @param {unknown} [body]
   * @param {object} [query]
   * @param {RequestOptions} [options]
   */
  _post(path, body, query, options) {
    return this.request('POST', path, { body, query, ...options });
  }

  /**
   * @internal
   * @param {string} path
   * @param {unknown} [body]
   * @param {object} [query]
   * @param {RequestOptions} [options]
   */
  _put(path, body, query, options) {
    return this.request('PUT', path, { body, query, ...options });
  }

  /**
   * @internal
   * @param {string} path
   * @param {unknown} [body]
   * @param {object} [query]
   * @param {RequestOptions} [options]
   */
  _patch(path, body, query, options) {
    return this.request('PATCH', path, { body, query, ...options });
  }

  /**
   * @internal
   * @param {string} path
   * @param {unknown} [body]
   * @param {object} [query]
   * @param {RequestOptions} [options]
   */
  _delete(path, body, query, options) {
    return this.request('DELETE', path, { body, query, ...options });
  }
}

/**
 * Nyaitter API のエラーを表す例外クラスです。
 */
export class NyaitterError extends Error {
  /**
   * @param {string} message - エラーメッセージ
   * @param {number} status - HTTP ステータスコード
   * @param {any} data - サーバーからのレスポンスデータ
   */
  constructor(message, status, data) {
    super(message);
    this.name = 'NyaitterError';
    this.status = status;
    this.data = data;
  }
}
