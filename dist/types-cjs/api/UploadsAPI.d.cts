/**
 * アップロード / メディア API
 * 画像や添付ファイルのアップロード・ストレージ使用量確認・ファイル削除などを行います。
 */
export declare class UploadsAPI {
    _client: import("../NyaitterClient.cjs").NyaitterClient;
    /** @param {import('../NyaitterClient.cjs').NyaitterClient} client */
    constructor(client: import('../NyaitterClient.cjs').NyaitterClient);
    /**
     * 直接アップロード先を発行します。
     * @param {object} params
     * @param {string} params.fileName
     * @param {string} [params.contentType]
     * @param {number} [params.asUserId]
     * @param {string} [params.replaceId]
     * @param {object} [options]
     * @param {AbortSignal} [options.signal] - 送信を中断するシグナル
     * @returns {Promise<{id: string, url: string|null, key: string, replaced?: boolean}>}
     */
    prepare(params: {
        fileName: string;
        contentType?: string;
        asUserId?: number;
        replaceId?: string;
    }, options?: {
        signal?: AbortSignal;
    }): Promise<{
        id: string;
        url: string | null;
        key: string;
        replaced?: boolean;
    }>;
    /**
     * @param {string} uploadId
     * @param {BodyInit|Uint8Array} file
     * @param {{contentType?: string, asUserId?: number|null, signal?: AbortSignal}} [options]
     */
    uploadPartResponse(uploadId: string, file: BodyInit | Uint8Array, { contentType, asUserId, signal }?: {
        contentType?: string;
        asUserId?: number | null;
        signal?: AbortSignal;
    }): Promise<Response>;
    /**
     * 画像などのファイルを Nyaitter サーバーにアップロードします。
     *
     * @param {object} params
     * @param {string|Uint8Array|ArrayBuffer|Blob} params.file - ファイルデータ（Node.js の Buffer を含む）
     * @param {string} params.fileName - ファイル名
     * @param {string} [params.contentType='image/png'] - MIME タイプ
     * @param {number} [params.asUserId] - インポスター代理アップロード時のユーザー ID
     * @param {object} [options]
     * @param {AbortSignal} [options.signal] - 送信を中断するシグナル
     * @returns {Promise<{ id: string, url: string, contentType: string, size: number }>}
     */
    upload(params: {
        file: string | Uint8Array | ArrayBuffer | Blob;
        fileName: string;
        contentType?: string;
        asUserId?: number;
    }, options?: {
        signal?: AbortSignal;
    }): Promise<{
        id: string;
        url: string;
        contentType: string;
        size: number;
    }>;
    /**
     * 自分のストレージ使用状況とファイル一覧を取得します。
     *
     * @param {{limit?: number, offset?: number}} [params]
     * @returns {Promise<{ limit_mb: number, limit_bytes: number, used_bytes: number, used_percent: number, files: Array<{ id: string, url: string, size: number, lastModified: string }> }>}
     */
    getStorage({ limit, offset }?: {
        limit?: number;
        offset?: number;
    }): Promise<{
        limit_mb: number;
        limit_bytes: number;
        used_bytes: number;
        used_percent: number;
        files: Array<{
            id: string;
            url: string;
            size: number;
            lastModified: string;
        }>;
    }>;
    /**
     * アップロード済みファイルを削除します。
     *
     * @param {string[]|{fileIds?: string[], asUserId?: number}} params - 削除するファイル ID リストまたはオプション（asUserId はインポスター代理削除時のユーザー ID）
     * @returns {Promise<{ success: boolean, deleted_count: number }>}
     */
    delete(params: string[] | {
        fileIds?: string[];
        asUserId?: number;
    }): Promise<{
        success: boolean;
        deleted_count: number;
    }>;
    /**
     * 添付画像ファイルのサムネイルURL を取得します。
     *
     * @param {string} fileId - ファイル ID
     * @returns {string} プレビュー URL
     */
    getPreviewUrl(fileId: string): string;
}
