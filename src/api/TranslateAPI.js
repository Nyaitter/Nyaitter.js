/**
 * 翻訳API
 * テキストを指定した言語へ翻訳します。
 */
export class TranslateAPI {
  /** @param {import('../NyaitterClient.js').NyaitterClient} client */
  constructor(client) {
    this._client = client;
  }

  /**
   * テキストを翻訳します。
   *
   * @param {object} params
   * @param {string} params.text - 翻訳するテキスト
   * @param {string} params.targetLanguage - 翻訳先の言語コード
   * @param {string} [params.sourceLanguage] - 翻訳元の言語コード。省略時は自動で判定されます
   * @returns {Promise<{ translated_text: string, source_language: string|null, target_language: string, cached: boolean }>}
   */
  translate(params) {
    const { text, targetLanguage, sourceLanguage } = params ?? {};
    const body = { text, target_language: targetLanguage, source_language: sourceLanguage || undefined };
    return this._client._post('/translate', body);
  }

  /**
   * 複数のテキストをまとめて翻訳します。
   *
   * @param {object} params
   * @param {string[]} params.texts - 翻訳するテキストの配列
   * @param {string} params.targetLanguage - 翻訳先の言語コード
   * @param {string} [params.sourceLanguage] - 翻訳元の言語コード。省略時は自動で判定されます
   * @returns {Promise<{ translations: object[] }>}
   */
  translateMany(params) {
    const { texts, targetLanguage, sourceLanguage } = params ?? {};
    const body = { texts, target_language: targetLanguage, source_language: sourceLanguage || undefined };
    return this._client._post('/translate', body);
  }
}
