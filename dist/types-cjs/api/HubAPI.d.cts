/**
 * Hub API
 * 絵文字セットとテーマの取得・投稿・いいね、Pocket の管理を行います。
 */
export declare class HubAPI {
    _client: import("../NyaitterClient.cjs").NyaitterClient;
    /** @param {import('../NyaitterClient.cjs').NyaitterClient} client */
    constructor(client: import('../NyaitterClient.cjs').NyaitterClient);
    /**
     * テーマを1件取得します。
     * @param {string} themeId - テーマ ID
     * @returns {Promise<{ theme: object }>}
     */
    getTheme(themeId: string): Promise<{
        theme: object;
    }>;
    /**
     * 公開されている絵文字セット一覧を取得します。
     * @param {object} [params]
     * @param {string} [params.q] - 検索語
     * @param {string} [params.sort] - 並び順
     * @param {number} [params.limit] - 取得件数
     * @param {number} [params.offset] - 取得開始位置
     * @returns {Promise<{ sets: object[], has_more: boolean }>}
     */
    listEmojiSets({ q, sort, limit, offset }?: {
        q?: string;
        sort?: string;
        limit?: number;
        offset?: number;
    }): Promise<{
        sets: object[];
        has_more: boolean;
    }>;
    /**
     * 公開されているテーマ一覧を取得します。
     * @param {object} [params]
     * @param {string} [params.q] - 検索語
     * @param {string} [params.sort] - 並び順
     * @param {number} [params.limit] - 取得件数
     * @param {number} [params.offset] - 取得開始位置
     * @returns {Promise<{ themes: object[], has_more: boolean }>}
     */
    listThemes({ q, sort, limit, offset }?: {
        q?: string;
        sort?: string;
        limit?: number;
        offset?: number;
    }): Promise<{
        themes: object[];
        has_more: boolean;
    }>;
    /**
     * 自分の絵文字セット一覧を取得します。
     * @param {object} [params]
     * @param {string} [params.q] - 検索語
     * @param {number} [params.limit] - 取得件数
     * @param {number} [params.offset] - 取得開始位置
     * @returns {Promise<{ sets: object[], has_more: boolean }>}
     */
    listMyEmojiSets({ q, limit, offset }?: {
        q?: string;
        limit?: number;
        offset?: number;
    }): Promise<{
        sets: object[];
        has_more: boolean;
    }>;
    /**
     * 自分のテーマ一覧を取得します。
     * @param {object} [params]
     * @param {string} [params.q] - 検索語
     * @param {number} [params.limit] - 取得件数
     * @param {number} [params.offset] - 取得開始位置
     * @returns {Promise<{ themes: object[], has_more: boolean }>}
     */
    listMyThemes({ q, limit, offset }?: {
        q?: string;
        limit?: number;
        offset?: number;
    }): Promise<{
        themes: object[];
        has_more: boolean;
    }>;
    /**
     * いいねした絵文字セット一覧を取得します。
     * @param {object} [params]
     * @param {string} [params.q] - 検索語
     * @param {number} [params.limit] - 取得件数
     * @param {number} [params.offset] - 取得開始位置
     * @returns {Promise<{ sets: object[], has_more: boolean }>}
     */
    listLikedEmojiSets({ q, limit, offset }?: {
        q?: string;
        limit?: number;
        offset?: number;
    }): Promise<{
        sets: object[];
        has_more: boolean;
    }>;
    /**
     * いいねしたテーマ一覧を取得します。
     * @param {object} [params]
     * @param {string} [params.q] - 検索語
     * @param {number} [params.limit] - 取得件数
     * @param {number} [params.offset] - 取得開始位置
     * @returns {Promise<{ themes: object[], has_more: boolean }>}
     */
    listLikedThemes({ q, limit, offset }?: {
        q?: string;
        limit?: number;
        offset?: number;
    }): Promise<{
        themes: object[];
        has_more: boolean;
    }>;
    /**
     * Pocket に入れた絵文字セット一覧を取得します。
     * @param {object} [params]
     * @param {string} [params.q] - 検索語
     * @param {string} [params.sort] - 並び順
     * @param {number} [params.limit] - 取得件数
     * @param {number} [params.offset] - 取得開始位置
     * @returns {Promise<{ sets: object[], has_more: boolean }>}
     */
    listPocketEmojiSets({ q, sort, limit, offset }?: {
        q?: string;
        sort?: string;
        limit?: number;
        offset?: number;
    }): Promise<{
        sets: object[];
        has_more: boolean;
    }>;
    /**
     * 絵文字セットへいいねを付け外しします。
     * @param {string} setId - 絵文字セット ID
     * @returns {Promise<{ set: object }>}
     */
    toggleEmojiSetLike(setId: string): Promise<{
        set: object;
    }>;
    /**
     * テーマへいいねを付け外しします。
     * @param {string} themeId - テーマ ID
     * @returns {Promise<{ theme: object }>}
     */
    toggleThemeLike(themeId: string): Promise<{
        theme: object;
    }>;
    /**
     * 絵文字セットを投稿します。
     * @param {object} payload - セットの内容
     * @returns {Promise<{ set: object }>}
     */
    createEmojiSet(payload: object): Promise<{
        set: object;
    }>;
    /**
     * 絵文字セットを更新します。
     * @param {string} setId - 絵文字セット ID
     * @param {object} payload - セットの内容
     * @returns {Promise<{ set: object }>}
     */
    updateEmojiSet(setId: string, payload: object): Promise<{
        set: object;
    }>;
    /**
     * 絵文字セットを削除します。
     * @param {string} setId - 絵文字セット ID
     * @returns {Promise<object>}
     */
    deleteEmojiSet(setId: string): Promise<object>;
    /**
     * テーマを投稿します。
     * @param {object} payload - テーマの内容
     * @returns {Promise<{ theme: object }>}
     */
    createTheme(payload: object): Promise<{
        theme: object;
    }>;
    /**
     * テーマを更新します。
     * @param {string} themeId - テーマ ID
     * @param {object} payload - テーマの内容
     * @returns {Promise<{ theme: object }>}
     */
    updateTheme(themeId: string, payload: object): Promise<{
        theme: object;
    }>;
    /**
     * テーマを削除します。
     * @param {string} themeId - テーマ ID
     * @returns {Promise<object>}
     */
    deleteTheme(themeId: string): Promise<object>;
    /**
     * ID の一覧から絵文字セットをまとめて取得します。
     * @param {string[]} ids - 絵文字セット ID の一覧
     * @returns {Promise<{ sets: object[] }>}
     */
    lookupEmojiSets(ids: string[]): Promise<{
        sets: object[];
    }>;
    /**
     * Pocket に入れた絵文字セットの ID 一覧を取得します。
     * @returns {Promise<{ set_ids: string[] }>}
     */
    getPocket(): Promise<{
        set_ids: string[];
    }>;
    /**
     * 絵文字セットを Pocket へ追加します。
     * @param {string[]} setIds - 絵文字セット ID の一覧
     * @returns {Promise<{ set_ids: string[] }>}
     */
    addPocket(setIds: string[]): Promise<{
        set_ids: string[];
    }>;
    /**
     * 絵文字セットを Pocket から外します。
     * @param {string} setId - 絵文字セット ID
     * @returns {Promise<{ set_ids: string[] }>}
     */
    removePocket(setId: string): Promise<{
        set_ids: string[];
    }>;
}
