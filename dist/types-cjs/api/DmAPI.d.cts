/**
 * ダイレクトメッセージAPI
 * DM グループの作成・取得・編集・脱退・メッセージ送受信・未読管理などを行います。
 * メンバーの追加はルーム更新（updateRoom の member）、退出は leave で行います。
 */
export declare class DmAPI {
    _client: import("../NyaitterClient.cjs").NyaitterClient;
    /** @param {import('../NyaitterClient.cjs').NyaitterClient} client */
    constructor(client: import('../NyaitterClient.cjs').NyaitterClient);
    /**
     * DM の一覧を取得します。
     *
     * @param {object} [params]
     * @param {number} [params.limit=50] - 取得件数（Server の既定値）
     * @param {number} [params.offset=0] - 取得開始位置
     * @returns {Promise<{ dm: object[], members: object[], unread_total: number }>}
     *
     * @example
     * const { dm, unread_total } = await client.dm.list();
     */
    list({ limit, offset }?: {
        limit?: number;
        offset?: number;
    }): Promise<{
        dm: object[];
        members: object[];
        unread_total: number;
    }>;
    /**
     * `list()` のエイリアスです。
     * @param {Parameters<DmAPI['list']>[0]} [params]
     */
    getRooms(params?: Parameters<DmAPI['list']>[0]): Promise<{
        dm: object[];
        members: object[];
        unread_total: number;
    }>;
    /**
     * 全体の DM 未読件数を取得します。
     *
     * @returns {Promise<{ unread_count: number }>}
     */
    getUnreadCount(): Promise<{
        unread_count: number;
    }>;
    /**
     * DM グループごとの未読件数マップを取得します。
     *
     * @returns {Promise<{ unread_total: number, unread_by_dm: Record<string, number> }>}
     */
    getUnreadCounts(): Promise<{
        unread_total: number;
        unread_by_dm: Record<string, number>;
    }>;
    /**
     * 指定ユーザーの DM 公開鍵を取得します。
     * @param {number[]|string} [userIds]
     */
    getKeys(userIds?: number[] | string): Promise<any>;
    /**
     * 自分の DM 公開鍵を登録します。
     * @param {string} publicKey
     */
    setKey(publicKey: string): Promise<any>;
    /** 自分の包んだ秘密鍵を取得します。 */
    getKeyMaterial(): Promise<any>;
    /**
     * キーコードを初めて設定します。
     *
     * @param {object} material - 公開鍵と、キーコードで包んだ秘密鍵まわり
     */
    setupKey(material: object): Promise<any>;
    /** キーコード証明用のチャレンジを取得します。 */
    getKeyChallenge(): Promise<any>;
    /** キーコード設定用のチャレンジの正解を受け取ります。 */
    issueKeyAnswer(): Promise<any>;
    /**
     * 開けたチャレンジの正解を送り、キーコードを証明します。
     * @param {string} answer
     */
    proveKey(answer: string): Promise<any>;
    /**
     * 新しい正解を包んだチャレンジへ差し替えます。
     * @param {string} challenge
     */
    rotateKeyChallenge(challenge: string): Promise<any>;
    /**
     * キーコードを変更します。
     * @param {object} material
     */
    changeKey(material: object): Promise<any>;
    /**
     * キーコードと鍵をリセットします。
     * @param {object} material
     */
    resetKey(material: object): Promise<any>;
    /**
     * 会話鍵の版と、自分の分の状態を取得します。
     * @param {string|number} dmId
     */
    getConversationKeys(dmId: string | number): Promise<any>;
    /**
     * 指定した版の、自分の分の会話鍵を取得します。
     * @param {string|number} dmId
     * @param {number} version
     */
    getConversationKey(dmId: string | number, version: number): Promise<any>;
    /**
     * 会話鍵を保存します。新しい版の作成と、既存の版への追加の両方に使います。
     *
     * @param {string} dmId - DM グループ ID
     * @param {object} params
     * @param {number} params.version - 鍵の版
     * @param {Array<object>} params.entries - メンバーごとに包んだ会話鍵
     */
    setConversationKeys(dmId: string, params: {
        version: number;
        entries: Array<object>;
    }): Promise<any>;
    /**
     * DM を削除します。
     * @param {string|number} dmId
     */
    delete(dmId: string | number): Promise<any>;
    /**
     * DM の招待を受諾します。
     * @param {string|number} dmId
     */
    accept(dmId: string | number): Promise<any>;
    /**
     * DM の招待を拒否します。
     * @param {string|number} dmId
     */
    decline(dmId: string | number): Promise<any>;
    /**
     * 指定ユーザーとの既存の 1対1 DM グループを検索します。
     *
     * @param {number|{ userId: number }} params - 相手のユーザー ID
     * @returns {Promise<{ dm: object|null }>}
     */
    find(params: number | {
        userId: number;
    }): Promise<{
        dm: object | null;
    }>;
    /**
     * DM グループの詳細を取得します。
     *
     * @param {string} dmId - DM グループ ID
     * @param {object} [params]
     * @param {number} [params.limit] - 取得するメッセージ数
     * @param {number} [params.offset]
     * @param {string} [params.before] - このメッセージより前を取得する起点
     * @param {boolean} [params.markRead] - 取得時に既読にする
     * @returns {Promise<{ dm: object[], members: object[], unread_total: number }>}
     */
    get(dmId: string, { limit, offset, before, markRead }?: {
        limit?: number;
        offset?: number;
        before?: string;
        markRead?: boolean;
    }): Promise<{
        dm: object[];
        members: object[];
        unread_total: number;
    }>;
    /**
     * `get()` のエイリアスです。
     * @param {string} dmId
     * @param {Parameters<DmAPI['get']>[1]} [params]
     */
    getRoom(dmId: string, params?: Parameters<DmAPI['get']>[1]): Promise<{
        dm: object[];
        members: object[];
        unread_total: number;
    }>;
    /**
     * 新しい DM グループを作成します。
     *
     * @param {object} params
     * @param {number[]} params.members - 招待するユーザー ID の配列
     * @param {string} [params.title] - グループ名
     * @param {string} [params.name] - グループ名
     * @returns {Promise<{ dm: object, created: boolean }>}
     */
    create(params: {
        members: number[];
        title?: string;
        name?: string;
    }): Promise<{
        dm: object;
        created: boolean;
    }>;
    /**
     * DM グループのタイトルや設定を更新します。
     *
     * @param {string} dmId - DM グループ ID
     * @param {object} params
     * @param {string} [params.title] - グループ名
     * @param {number[]} [params.members]
     * @param {number[]} [params.member]
     * @param {number} [params.hostId]
     * @param {object[]} [params.post]
     * @param {string|null} [params.iconData]
     * @param {string} [params.stateVersion] - 取得した DM の state_version。post を更新するときは必須です。競合時は再取得してください。
     * @returns {Promise<{ dm: object }>}
     */
    updateRoom(dmId: string, { title, members, member, hostId, post, stateVersion, iconData }?: {
        title?: string;
        members?: number[];
        member?: number[];
        hostId?: number;
        post?: object[];
        iconData?: string | null;
        stateVersion?: string;
    }): Promise<{
        dm: object;
    }>;
    /**
     * DM グループから脱退します。
     *
     * @param {string} dmId - DM グループ ID
     * @returns {Promise<{ success: boolean }>}
     */
    leave(dmId: string): Promise<{
        success: boolean;
    }>;
    /**
     * DM グループにメッセージを送信します。
     *
     * @param {string} dmId - DM グループ ID
     * @param {object} params
     * @param {string} [params.content] - メッセージ本文
     * @param {Array<object>} [params.attachments] - 添付ファイル
     * @param {object} [params.e2e] - E2E 暗号化ペイロード
     * @param {string} [params.reply_to] - 同じ会話内の返信先メッセージ ID
     * @param {string} [params.requestId] - 再送時に再利用する UUID（サーバーの対応が必要）
     * @param {{content?: string, attachments?: Array<object>, e2e?: object, reply_to?: string}} [params.message]
     * @returns {Promise<{ dm: object, message: object }>}
     */
    sendMessage(dmId: string, { message, requestId, ...fields }?: {
        content?: string;
        attachments?: Array<object>;
        e2e?: object;
        reply_to?: string;
        requestId?: string;
        message?: {
            content?: string;
            attachments?: Array<object>;
            e2e?: object;
            reply_to?: string;
        };
    }): Promise<{
        dm: object;
        message: object;
    }>;
    /**
     * 送信済みメッセージを編集します。
     *
     * @param {string} dmId - DM グループ ID
     * @param {string|number} messageId - メッセージ ID
     * @param {object} params
     * @param {string} [params.content] - 編集後のメッセージ本文
     * @param {object} [params.e2e] - 暗号化メッセージの編集後の封筒
     * @returns {Promise<{ success: boolean, message: object }>}
     */
    editMessage(dmId: string, messageId: string | number, { content, e2e }?: {
        content?: string;
        e2e?: object;
    }): Promise<{
        success: boolean;
        message: object;
    }>;
    /**
     * 自分の送信済みメッセージを削除します。
     *
     * @param {string} dmId - DM グループ ID
     * @param {string|number} messageId - 削除するメッセージ ID
     * @returns {Promise<{ success: boolean }>}
     */
    deleteMessage(dmId: string, messageId: string | number): Promise<{
        success: boolean;
    }>;
    /**
     * DM メッセージにリアクションを追加します。
     *
     * @param {string|number} dmId
     * @param {string|number} messageId
     * @param {string} reaction
     * @returns {Promise<{success: boolean, message_id: string, reactions: {emoji: string, users: number[]}[], reaction_version: number}>}
     */
    addReaction(dmId: string | number, messageId: string | number, reaction: string): Promise<{
        success: boolean;
        message_id: string;
        reactions: {
            emoji: string;
            users: number[];
        }[];
        reaction_version: number;
    }>;
    /**
     * DM メッセージのリアクションを解除します。
     *
     * @param {string|number} dmId
     * @param {string|number} messageId
     * @param {string} reaction
     * @returns {Promise<{success: boolean, message_id: string, reactions: {emoji: string, users: number[]}[], reaction_version: number}>}
     */
    removeReaction(dmId: string | number, messageId: string | number, reaction: string): Promise<{
        success: boolean;
        message_id: string;
        reactions: {
            emoji: string;
            users: number[];
        }[];
        reaction_version: number;
    }>;
    /**
     * DM グループのメッセージを既読にします。
     *
     * @param {string} dmId - DM グループ ID
     * @param {object} [params]
     * @param {string|number} [params.messageId] - 互換用（サーバーは指定を無視します）
     * @returns {Promise<{ success: boolean }>}
     */
    markAsRead(dmId: string, { messageId }?: {
        messageId?: string | number;
    }): Promise<{
        success: boolean;
    }>;
}
