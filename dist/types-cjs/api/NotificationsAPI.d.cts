/**
 * 通知 API
 * 通知の取得・作成・既読・クリック状態管理・削除などを行います。
 */
export declare class NotificationsAPI {
    _client: import("../NyaitterClient.cjs").NyaitterClient;
    /** @param {import('../NyaitterClient.cjs').NyaitterClient} client */
    constructor(client: import('../NyaitterClient.cjs').NyaitterClient);
    /**
     * 通知一覧を取得します。
     *
     * @param {object} [params]
     * @param {number} [params.limit=50] - 取得件数
     * @param {number} [params.offset=0] - 取得開始位置
     * @param {string} [params.cursor] - 続きの取得に使うカーソル。指定すると offset は使いません
     * @param {string|Date} [params.since] - この日時以降の通知のみ取得
     * @param {string[]} [params.types] - 絞り込む通知の種類
     * @param {boolean} [params.grouped] - 同じ対象への通知をまとめる
     * @param {number[]} [params.fromUserIds] - 絞り込む送信者ユーザーの ID
     * @param {import('../NyaitterClient.cjs').RequestOptions} [options]
     * @returns {Promise<{ notifications: object[], notification_unread_count: number, has_more?: boolean, next_cursor?: string|null }>}
     *
     * @example
     * const { notifications, notification_unread_count } = await client.notifications.list();
     * console.log(`未読: ${notification_unread_count} 件`);
     */
    list({ limit, offset, cursor, since, types, fromUserIds, grouped }?: {
        limit?: number;
        offset?: number;
        cursor?: string;
        since?: string | Date;
        types?: string[];
        grouped?: boolean;
        fromUserIds?: number[];
    }, options?: import('../NyaitterClient.cjs').RequestOptions): Promise<{
        notifications: object[];
        notification_unread_count: number;
        has_more?: boolean;
        next_cursor?: string | null;
    }>;
    /**
     * 未読の通知件数を取得します。
     *
     * @returns {Promise<{ unread_count: number }>}
     *
     * @example
     * const { unread_count } = await client.notifications.getUnreadCount();
     */
    getUnreadCount(): Promise<{
        unread_count: number;
    }>;
    /**
     * 新しい通知を送信します。
     *
     * @param {object} params
     * @param {number} params.recipientId - 送信先ユーザー ID
     * @param {string} params.type - 通知タイプ。一般ユーザーにはサーバー側の種別・対象制限があります。
     * @param {object} [params.target] - 通知対象
     * @returns {Promise<{ success: boolean, notification: object|null }>}
     *
     * @example
     * await client.notifications.create({
     *   recipientId: 12,
     *   type: 'mention',
     *   target: { kind: 'post', id: 123 },
     * });
     */
    create(params: {
        recipientId: number;
        type: string;
        target?: object;
    }): Promise<{
        success: boolean;
        notification: object | null;
    }>;
    /**
     * 通知を既読にします。
     *
     * @param {number} notificationId - 通知 ID
     * @returns {Promise<{ success: boolean, notification_unread_count: number }>}
     */
    markAsRead(notificationId: number): Promise<{
        success: boolean;
        notification_unread_count: number;
    }>;
    /**
     * 通知をクリック済みにマークします。
     *
     * @param {number} notificationId - 通知 ID
     * @returns {Promise<{ success: boolean, read: boolean, clicked: boolean, notification_unread_count: number }>}
     */
    markAsClicked(notificationId: number): Promise<{
        success: boolean;
        read: boolean;
        clicked: boolean;
        notification_unread_count: number;
    }>;
    /**
     * 指定した通知をまとめて既読にします。
     * @param {number[]} notificationIds
     * @returns {Promise<{ success: boolean, notification_unread_count: number }>}
     */
    markGroupAsRead(notificationIds: number[]): Promise<{
        success: boolean;
        notification_unread_count: number;
    }>;
    /**
     * 指定したポストに紐づく自分の通知をすべて既読にします。
     *
     * @param {number} postId - ポスト ID
     * @returns {Promise<{ success: boolean, notification_unread_count: number }>}
     */
    markAsReadByPost(postId: number): Promise<{
        success: boolean;
        notification_unread_count: number;
    }>;
    /**
     * すべての通知を既読にします。
     *
     * @param {import('../NyaitterClient.cjs').RequestOptions} [options]
     * @returns {Promise<{ success: boolean, notification_unread_count: number }>}
     *
     * @example
     * await client.notifications.markAllAsRead();
     */
    markAllAsRead(options?: import('../NyaitterClient.cjs').RequestOptions): Promise<{
        success: boolean;
        notification_unread_count: number;
    }>;
    /**
     * すべての通知をクリック済みにします。
     *
     * @returns {Promise<{ success: boolean, notification_unread_count: number }>}
     */
    markAllAsClicked(): Promise<{
        success: boolean;
        notification_unread_count: number;
    }>;
    /**
     * 通知を削除します。
     *
     * @param {number} notificationId - 削除する通知 ID
     * @returns {Promise<{ success: boolean }>}
     */
    delete(notificationId: number): Promise<{
        success: boolean;
    }>;
}
