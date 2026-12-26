/**
 * アップロード / メディア API
 * 画像や添付ファイルのアップロード・ストレージ使用量確認・ファイル削除などを行います。
 */
export class UploadsAPI {
  /** @param {import('../NyaitterClient.js').NyaitterClient} client */
  constructor(client) {
    this._client = client;
  }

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
  prepare(params, options) {
    const { fileName, contentType, asUserId, replaceId } = params ?? {};
    return this._client._post('/uploads/prepare', {
      fileName, contentType, as_user_id: asUserId, replaceId,
    }, undefined, options);
  }

  /**
   * @param {string} uploadId
   * @param {BodyInit|Uint8Array} file
   * @param {{contentType?: string, asUserId?: number|null, signal?: AbortSignal}} [options]
   */
  uploadPartResponse(uploadId, file, { contentType = 'application/octet-stream', asUserId = null, signal } = {}) {
    return this._client.requestResponse(`/uploads/${encodeURIComponent(uploadId)}`, {
      method: 'PUT',
      headers: {
        'Content-Type': contentType,
        ...(typeof asUserId === 'number' && Number.isInteger(asUserId) && asUserId > 0 ? { 'X-As-User-Id': String(asUserId) } : {}),
      },
      body: file,
      signal,
    });
  }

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
  async upload(params, options) {
    const { file, fileName, asUserId } = params ?? {};
    let { contentType = 'image/png' } = params ?? {};
    let base64String = '';

    if (typeof file === 'string') {
      base64String = file.replace(/^data:[^;]+;base64,/, '').trim();
    } else if (file instanceof Uint8Array || (typeof Buffer !== 'undefined' && Buffer.isBuffer(file))) {
      if (typeof Buffer !== 'undefined') {
        base64String = Buffer.from(file).toString('base64');
      } else {
        let binary = '';
        const bytes = file;
        for (let i = 0; i < bytes.byteLength; i++) {
          binary += String.fromCharCode(bytes[i]);
        }
        base64String = btoa(binary);
      }
    } else if (file instanceof ArrayBuffer) {
      const bytes = new Uint8Array(file);
      if (typeof Buffer !== 'undefined') {
        base64String = Buffer.from(bytes).toString('base64');
      } else {
        let binary = '';
        for (let i = 0; i < bytes.byteLength; i++) {
          binary += String.fromCharCode(bytes[i]);
        }
        base64String = btoa(binary);
      }
    } else if (typeof Blob !== 'undefined' && file instanceof Blob) {
      const arrayBuffer = await file.arrayBuffer();
      const bytes = new Uint8Array(arrayBuffer);
      if (typeof Buffer !== 'undefined') {
        base64String = Buffer.from(bytes).toString('base64');
      } else {
        let binary = '';
        for (let i = 0; i < bytes.byteLength; i++) {
          binary += String.fromCharCode(bytes[i]);
        }
        base64String = btoa(binary);
      }
      if (!contentType && file.type) {
        contentType = file.type;
      }
    } else {
      throw new Error('サポートされていないファイル形式です。Base64 文字列、Buffer、Uint8Array、または Blob を指定してください。');
    }

    return this._client._post('/uploads', {
      file: base64String,
      fileName,
      contentType,
      as_user_id: asUserId,
    }, undefined, options);
  }

  /**
   * 自分のストレージ使用状況とファイル一覧を取得します。
   *
   * @param {{limit?: number, offset?: number}} [params]
   * @returns {Promise<{ limit_mb: number, limit_bytes: number, used_bytes: number, used_percent: number, files: Array<{ id: string, url: string, size: number, lastModified: string }> }>}
   */
  getStorage({ limit, offset } = {}) {
    return this._client._get('/uploads/storage', { limit, offset });
  }

  /**
   * アップロード済みファイルを削除します。
   *
   * @param {string[]|{fileIds?: string[], asUserId?: number}} params - 削除するファイル ID リストまたはオプション（asUserId はインポスター代理削除時のユーザー ID）
   * @returns {Promise<{ success: boolean, deleted_count: number }>}
   */
  delete(params) {
    const fileIds = Array.isArray(params) ? params : params?.fileIds;
    const asUserId = Array.isArray(params) ? undefined : params?.asUserId;
    return this._client._delete('/uploads', {
      fileIds,
      as_user_id: asUserId,
    });
  }

  /**
   * 添付画像ファイルのサムネイルURL を取得します。
   *
   * @param {string} fileId - ファイル ID
   * @returns {string} プレビュー URL
   */
  getPreviewUrl(fileId) {
    const cleanId = String(fileId || '').trim();
    return `${this._client._baseUrl}/uploads/preview?file_id=${encodeURIComponent(cleanId)}`;
  }
}
