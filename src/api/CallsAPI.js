/**
 * ステージ・通話 API
 * ステージ（公開/グループ限定の音声ルーム）の作成・検索・参加情報取得・終了や、
 * DM 通話の参加情報取得、ゲスト参加セッションの発行を行います。
 *
 * WebRTC のシグナリングは `client.realtime()` の `call:*` メッセージで行い、
 * ここで取得した `ice_servers` / `ice_transport_policy` を RTCPeerConnection に渡します。
 */
export class CallsAPI {
  /** @param {import('../NyaitterClient.js').NyaitterClient} client */
  constructor(client) {
    this._client = client;
  }

  /**
   * 参加可能なステージを検索・取得します。
   *
   * @param {object} [params]
   * @param {string} [params.query] - 検索キーワード（最大200文字）
   * @param {number} [params.offset=0] - 取得開始位置
   * @param {import('../NyaitterClient.js').RequestOptions} [options]
   * @returns {Promise<{ stages: object[], has_more: boolean }>}
   *
   * @example
   * const { stages } = await client.calls.listStages({ query: '雑談' });
   */
  listStages({ query, offset = 0 } = {}, options) {
    return this._client._get('/calls/stages', { query, offset }, options);
  }

  /**
   * ステージを開始、または未来の日時で予約します。
   *
   * @param {object} params
   * @param {string} params.name - ステージ名
   * @param {string} [params.description] - 説明（最大2000文字）
   * @param {'public'|'group'|'private'} [params.visibility='public'] - 公開範囲
   * @param {string} [params.group_id] - `visibility` が `'group'` のときの対象グループ ID
   * @param {string} [params.groupId]
   * @param {string} [params.scheduled_at] - 予約開始日時（ISO 8601、未来のみ）
   * @param {string} [params.scheduledAt]
   * @param {number[]} [params.invite_ids] - 招待するユーザー ID の配列
   * @param {number[]} [params.inviteIds]
   * @param {number[]} [params.speaker_ids] - スピーカーにするユーザー ID の配列
   * @param {number[]} [params.speakerIds]
   * @param {boolean} [params.allow_guest_join] - ゲスト参加を許可するか
   * @param {boolean} [params.allowGuestJoin]
   * @returns {Promise<{ stage: object }>}
   *
   * @example
   * const { stage } = await client.calls.createStage({ name: 'はじめてのステージ' });
   */
  createStage(params) {
    const {
      name,
      description,
      visibility,
      group_id,
      groupId,
      scheduled_at,
      scheduledAt,
      invite_ids,
      inviteIds,
      speaker_ids,
      speakerIds,
      allow_guest_join,
      allowGuestJoin,
    } = params ?? {};
    return this._client._post('/calls/stages', {
      name,
      description,
      visibility,
      group_id: group_id !== undefined ? group_id : groupId,
      scheduled_at: scheduled_at !== undefined ? scheduled_at : scheduledAt,
      invite_ids: invite_ids !== undefined ? invite_ids : inviteIds,
      speaker_ids: speaker_ids !== undefined ? speaker_ids : speakerIds,
      allow_guest_join: allow_guest_join !== undefined ? allow_guest_join : allowGuestJoin,
    });
  }

  /**
   * ステージの参加情報を取得します。
   * 応答には WebRTC 接続に使う `ice_servers` と `ice_transport_policy` が含まれます。
   *
   * @param {string} id - ステージ ID
   * @param {import('../NyaitterClient.js').RequestOptions} [options]
   * @returns {Promise<{ stage: object, role: string, guest: boolean, host: object, participants: object[], ice_transport_policy: string, bundle_policy: string, rtcp_mux_policy: string, ice_servers: object[] }>}
   *
   * @example
   * const info = await client.calls.getStage(stage.id);
   */
  getStage(id, options) {
    return this._client._get(`/calls/stages/${encodeURIComponent(id)}`, undefined, options);
  }

  /**
   * ステージの状態・スピーカー・招待・ゲスト参加設定を更新します（ホストのみ）。
   *
   * @param {string} id - ステージ ID
   * @param {object} [params]
   * @param {'live'|'ended'} [params.status] - ステージの状態
   * @param {number[]} [params.speaker_ids] - スピーカーにするユーザー ID の配列
   * @param {number[]} [params.speakerIds]
   * @param {number[]} [params.invite_ids] - 追加で招待するユーザー ID の配列
   * @param {number[]} [params.inviteIds]
   * @param {boolean} [params.allow_guest_join] - ゲスト参加を許可するか
   * @param {boolean} [params.allowGuestJoin]
   * @param {import('../NyaitterClient.js').RequestOptions} [options]
   * @returns {Promise<{ stage: object }>}
   */
  updateStage(id, { status, speaker_ids, speakerIds, invite_ids, inviteIds, allow_guest_join, allowGuestJoin } = {}, options) {
    return this._client._patch(`/calls/stages/${encodeURIComponent(id)}`, {
      status,
      speaker_ids: speaker_ids !== undefined ? speaker_ids : speakerIds,
      invite_ids: invite_ids !== undefined ? invite_ids : inviteIds,
      allow_guest_join: allow_guest_join !== undefined ? allow_guest_join : allowGuestJoin,
    }, undefined, options);
  }

  /**
   * ステージへの参加状態を取得します。
   * 戻り値の `space.membership` に自分の参加状態が入ります（未参加のときは含まれません）。
   *
   * @param {string} id - ステージ ID
   * @param {import('../NyaitterClient.js').RequestOptions} [options]
   * @returns {Promise<{ space: object, channels: object[] }>}
   *
   * @example
   * const { space } = await client.calls.getStageMembership(stage.id);
   */
  getStageMembership(id, options) {
    return this._client._get(`/spaces/${encodeURIComponent(id)}`, undefined, options);
  }

  /**
   * ステージの公開範囲を変更します（ホストのみ）。
   *
   * @param {string} id - ステージ ID
   * @param {object} [params]
   * @param {'public'|'group'|'private'} [params.visibility] - 公開範囲
   * @param {string|number} [params.groupId] - `visibility` が `'group'` のときの対象グループ ID
   * @param {import('../NyaitterClient.js').RequestOptions} [options]
   * @returns {Promise<{ space: object }>}
   *
   * @example
   * await client.calls.updateStageVisibility(stage.id, { visibility: 'public' });
   */
  updateStageVisibility(id, { visibility, groupId } = {}, options) {
    return this._client._patch(`/spaces/${encodeURIComponent(id)}`, {
      visibility,
      group_id: groupId,
    }, undefined, options);
  }

  /**
   * ステージから退出します。
   *
   * @param {string} id - ステージ ID
   * @returns {Promise<{ removed: boolean }>}
   *
   * @example
   * await client.calls.leaveStage(stage.id);
   */
  leaveStage(id) {
    return this._client._post(`/spaces/${encodeURIComponent(id)}/leave`, {});
  }

  /**
   * 未ログインのゲストとしてステージに参加するためのセッションを発行します。
   * 実際の制御は `client.realtime()` の `call:*` メッセージで行います。
   *
   * @param {string} id - ステージ ID
   * @returns {Promise<{ guest_id: string }>}
   */
  createGuestSession(id) {
    return this._client._post(`/calls/stages/${encodeURIComponent(id)}/guest-session`);
  }

  /**
   * 発行済みのゲスト参加セッションを終了します。
   *
   * @returns {Promise<{ ok: boolean }>}
   */
  deleteGuestSession() {
    return this._client._delete('/calls/stages/guest-session');
  }

  /**
   * DM 通話の参加情報を取得します。
   * 応答には WebRTC 接続に使う `ice_servers` と `ice_transport_policy` が含まれます。
   *
   * @param {string} dmId - DM グループ ID
   * @returns {Promise<{ title: string, members: object[], participants: object[], active: boolean, ice_transport_policy: string, bundle_policy: string, rtcp_mux_policy: string, ice_servers: object[] }>}
   *
   * @example
   * const call = await client.calls.getDmCall('dm_group_id');
   */
  getDmCall(dmId) {
    return this._client._get(`/calls/dm/${encodeURIComponent(dmId)}`);
  }

  /**
   * 参加情報レスポンスから WebRTC 用の ICE 設定を取り出します。
   *
   * @param {{ice_servers?: object[], ice_transport_policy?: string, bundle_policy?: string, rtcp_mux_policy?: string}} [info] - `getStage()` または `getDmCall()` の戻り値
   * @returns {{ iceServers: object[], iceTransportPolicy: string, bundlePolicy: string, rtcpMuxPolicy: string }}
   *
   * @example
   * const pc = new RTCPeerConnection(client.calls.getIceConfig(await client.calls.getStage(id)));
   */
  getIceConfig(info = {}) {
    return {
      iceServers: Array.isArray(info.ice_servers) ? info.ice_servers : [],
      iceTransportPolicy: info.ice_transport_policy || 'all',
      // max-bundle で音声・映像を単一トランスポートに集約し、ICE candidate 数・
      // SDP サイズ・接続確立時間を削減する（サーバー未対応時は既定値を使用）。
      bundlePolicy: info.bundle_policy || 'max-bundle',
      rtcpMuxPolicy: info.rtcp_mux_policy || 'require',
    };
  }
}
