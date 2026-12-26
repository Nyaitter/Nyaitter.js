/**
 * 報告API
 * 不適切な投稿やユーザーの通報、および管理者向けモデレーション審査を行います。
 */
export class ReportsAPI {
  /** @param {import('../NyaitterClient.js').NyaitterClient} client */
  constructor(client) {
    this._client = client;
  }

  /** 管理者専用。割当済み通報を取得します（`required` 認証だけでなくServer側admin権限が必要）。
   * @param {{status?: string, targetKind?: string, groupId?: string|number, limit?: number, offset?: number}} [params]
   */
  listAssigned({ status, targetKind, groupId, limit = 50, offset = 0 } = {}) {
    return this._client._get('/reports/assigned', { status, target_kind: targetKind, group_id: groupId, limit, offset });
  }

  /** 管理者専用。割当済み通報の件数集計を取得します。
   * @param {{status?: string}} [params]
   */
  getAssignedSummary({ status } = {}) {
    return this._client._get('/reports/assigned/summary', { status });
  }

  /**
   * 管理者専用。report assignment種別により `decision`/`actions` 等のbody要件が異なります。
   * @param {string|number} reportId
   */
  resolve(reportId, body = {}) {
    return this._client._post(`/reports/${encodeURIComponent(reportId)}/resolve`, body);
  }

  /** @param {string|number} reportId */
  retractTrust(reportId, body = {}) {
    return this._client._post(`/reports/${encodeURIComponent(reportId)}/trust-retract`, body);
  }

  /**
   * 不適切な投稿またはユーザーを通報・報告します。
   *
   * @param {object} params
   * @param {'post'|'user'} params.targetKind - 報告対象の種類
   * @param {number|string} params.targetId - 報告対象の投稿 ID またはユーザー ID
   * @param {string} params.description - 通報理由・詳細説明
   * @param {number} [params.postAsUserId] - 代理通報ユーザー ID
   * @returns {Promise<{ success: boolean, report: { id: number, status: string, assignment_type: string, reporter_id: number, target_kind: string, target_id: number, assigned_at: string|null, created_at: string } }>}
   *
   * @example
   * await client.reports.create({
   *   targetKind: 'post',
   *   targetId: 123,
   *   description: 'スパム投稿です。',
   * });
   */
  create(params) {
    const { targetKind, targetId, description, postAsUserId } = params ?? {};
    return this._client._post('/reports', {
      target_kind: targetKind,
      target_id: targetId,
      description,
      post_as_user_id: postAsUserId,
    });
  }

  /**
   * 通報一覧を取得します。
   *
   * @param {object} [params]
   * @param {string} [params.status] - 絞り込みステータス
   * @param {number} [params.limit=50] - 取得件数
   * @param {number} [params.offset=0] - 取得開始位置
   * @returns {Promise<{ reports: object[] }>}
   */
  list({ status, limit = 50, offset = 0 } = {}) {
    return this._client._get('/reports', { status, limit, offset });
  }

  /**
   * 通報の詳細を取得します。
   *
   * @param {number} reportId - 通報 ID
   * @returns {Promise<{ report: object }>}
   */
  get(reportId) {
    return this._client._get(`/reports/${encodeURIComponent(reportId)}`);
  }

  /**
   * 通報の審査ステータスを更新します。
   *
   * @param {number} reportId - 通報 ID
   * @param {object} params
   * @param {string} params.status - 新しいステータス
   * @param {string} [params.note] - モデレーターメモ
   * @param {string} [params.action] - 実行したアクション
   * @returns {Promise<{ success: boolean, report: object }>}
   */
  update(reportId, params) {
    const { status, note, action } = params ?? {};
    return this._client._patch(`/reports/${encodeURIComponent(reportId)}`, {
      status,
      note,
      action,
    });
  }

  /**
   * 管理者専用。対象へ直接モデレートを行い、通報として記録します。
   *
   * @param {object} body - 対象と実行内容。投稿は `{ postId, actions }`、ユーザーは `{ targetUserId, actions }`
   * @returns {Promise<{ success: boolean, report: object }>}
   */
  moderateDirectly(body = {}) {
    return this._client._post('/reports/direct', body);
  }

  /**
   * 管理者専用。完了した通報の対応を取り消します。
   *
   * @param {number} reportId - 通報 ID
   * @returns {Promise<{ success: boolean, report: object }>}
   */
  undo(reportId) {
    return this._client._post(`/reports/${encodeURIComponent(reportId)}/undo`, {});
  }
}
