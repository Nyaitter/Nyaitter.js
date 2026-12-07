/** スペースとチャンネルを操作します。 */
export declare class SpacesAPI {
    _client: import("../NyaitterClient.cjs").NyaitterClient;
    /** @param {import('../NyaitterClient.cjs').NyaitterClient} client */
    constructor(client: import('../NyaitterClient.cjs').NyaitterClient);
    /** 音声通話用の接続設定を取得します。 */
    getIceServers(): Promise<any>;
    /** @param {{query?: string, limit?: number, offset?: number}} [options] */
    list({ query, limit, offset }?: {
        query?: string;
        limit?: number;
        offset?: number;
    }): Promise<any>;
    /** @param {{limit?: number, offset?: number}} [options] */
    getMine({ limit, offset }?: {
        limit?: number;
        offset?: number;
    }): Promise<any>;
    /** @param {{name: string, visibility: 'public'|'private'|'group', description?: string, groupId?: number|string, iconData?: string, headerImage?: string}} options - group visibility の場合は有効な groupId も必要です */
    create({ name, description, visibility, groupId, iconData, headerImage }?: {
        name: string;
        visibility: 'public' | 'private' | 'group';
        description?: string;
        groupId?: number | string;
        iconData?: string;
        headerImage?: string;
    }): Promise<any>;
    /** @param {number|string} spaceId */
    get(spaceId: number | string): Promise<any>;
    /**
     * @param {number|string} spaceId
     * @param {{name?: string, description?: string, visibility?: 'public'|'private'|'group', groupId?: number|string, iconData?: string, headerImage?: string}} [options]
     */
    update(spaceId: number | string, { name, description, visibility, groupId, iconData, headerImage }?: {
        name?: string;
        description?: string;
        visibility?: 'public' | 'private' | 'group';
        groupId?: number | string;
        iconData?: string;
        headerImage?: string;
    }): Promise<any>;
    /** @param {number|string} spaceId */
    delete(spaceId: number | string): Promise<any>;
    /** @param {number|string} spaceId */
    join(spaceId: number | string): Promise<any>;
    /** @param {number|string} spaceId */
    leave(spaceId: number | string): Promise<any>;
    /**
     * スペースへユーザーを招待します。招待は保留状態になり、相手が承諾すると参加します。
     *
     * @param {number|string} spaceId
     * @param {number|string} userId - 招待するユーザーの ID
     */
    invite(spaceId: number | string, userId: number | string): Promise<any>;
    /**
     * スペースの保留中の招待一覧を取得します。
     *
     * @param {number|string} spaceId
     * @param {{limit?: number, offset?: number}} [options]
     */
    getInvites(spaceId: number | string, { limit, offset }?: {
        limit?: number;
        offset?: number;
    }): Promise<any>;
    /**
     * 保留中の招待を取り消します。
     *
     * @param {number|string} spaceId
     * @param {string} inviteId
     */
    cancelInvite(spaceId: number | string, inviteId: string): Promise<any>;
    /** 自分に届いているスペース招待一覧を取得します。 */
    getInvitesMine({ limit, offset }?: {
        limit?: number | undefined;
        offset?: number | undefined;
    }): Promise<any>;
    /**
     * スペース招待に応答します。
     *
     * @param {string} inviteId - 招待 ID
     * @param {'accept'|'decline'} decision - 応答判定
     */
    respondInvite(inviteId: string, decision: 'accept' | 'decline'): Promise<any>;
    /**
     * @param {number|string} spaceId
     * @param {{limit?: number, offset?: number}} [options]
     */
    getMembers(spaceId: number | string, { limit, offset }?: {
        limit?: number;
        offset?: number;
    }): Promise<any>;
    /** @param {number|string} spaceId */
    getChannels(spaceId: number | string): Promise<any>;
    /**
     * @param {number|string} spaceId
     * @param {{name?: string, kind?: 'text'|'voice'}} [options]
     */
    createChannel(spaceId: number | string, { name, kind }?: {
        name?: string;
        kind?: 'text' | 'voice';
    }): Promise<any>;
    /**
     * @param {number|string} spaceId
     * @param {number|string} channelId
     * @param {{name?: string, kind?: 'text'|'voice'}} [options]
     */
    updateChannel(spaceId: number | string, channelId: number | string, { name, kind }?: {
        name?: string;
        kind?: 'text' | 'voice';
    }): Promise<any>;
    /**
     * @param {number|string} spaceId
     * @param {number|string} channelId
     */
    deleteChannel(spaceId: number | string, channelId: number | string): Promise<any>;
    /**
     * @param {number|string} spaceId
     * @param {number|string} channelId
     * @param {{limit?: number, beforeId?: number|string}} [options]
     */
    getMessages(spaceId: number | string, channelId: number | string, { limit, beforeId }?: {
        limit?: number;
        beforeId?: number | string;
    }): Promise<any>;
    /**
     * @param {number|string} spaceId
     * @param {number|string} channelId
     * @param {{content?: string}} [options]
     */
    sendMessage(spaceId: number | string, channelId: number | string, { content }?: {
        content?: string;
    }): Promise<any>;
    /**
     * @param {number|string} spaceId
     * @param {number|string} messageId
     */
    deleteMessage(spaceId: number | string, messageId: number | string): Promise<any>;
}
