/**
 * 認証 API
 * 現行Serverのプロバイダー認証、ログイン承認、セッション管理などを行います。
 */
export declare class AuthAPI {
    _client: import("../NyaitterClient.cjs").NyaitterClient;
    /** @param {import('../NyaitterClient.cjs').NyaitterClient} client */
    constructor(client: import('../NyaitterClient.cjs').NyaitterClient);
    /** @param {import('../NyaitterClient.cjs').RequestOptions} [options] */
    getProviders(options?: import('../NyaitterClient.cjs').RequestOptions): Promise<any>;
    /** @param {string} provider */
    verifyProvider(provider: string, body?: {}): Promise<any>;
    /**
     * @param {string|number} id
     * @param {string} approvalToken
     */
    pollLoginApproval(id: string | number, approvalToken: string): Promise<any>;
    /** @param {import('../NyaitterClient.cjs').RequestOptions} [options] */
    getLinkedProviders(options?: import('../NyaitterClient.cjs').RequestOptions): Promise<any>;
    /** @param {string} provider */
    initiateProvider(provider: string, body?: {}): Promise<any>;
    /** @param {string} provider */
    initiateProviderLink(provider: string, body?: {}): Promise<any>;
    /** @param {string} provider */
    verifyProviderLink(provider: string, body?: {}): Promise<any>;
    /**
     * @param {string} provider
     * @param {string|number} providerUserId
     */
    unlinkProvider(provider: string, providerUserId: string | number): Promise<any>;
    /** @param {string|number} id */
    getLoginApproval(id: string | number): Promise<any>;
    /**
     * @param {string|number} id
     * @param {string} decision
     */
    decideLoginApproval(id: string | number, decision: string): Promise<any>;
    /** @param {string} code */
    lookupDeviceLoginRequest(code: string): Promise<any>;
    /**
     * @param {string|number} id
     * @param {string} decision
     */
    decideDeviceLoginRequest(id: string | number, decision: string): Promise<any>;
    /** @param {{approvalId?: string, approvalToken?: string}} [params] */
    startAccountRecovery({ approvalId, approvalToken }?: {
        approvalId?: string;
        approvalToken?: string;
    }): Promise<any>;
    /**
     * @param {string|number} id
     * @param {string} recoveryToken
     */
    pollAccountRecovery(id: string | number, recoveryToken: string): Promise<any>;
    /** @param {string|number} id */
    getAccountRecovery(id: string | number): Promise<any>;
    /**
     * @param {string|number} id
     * @param {string} decision
     */
    decideAccountRecovery(id: string | number, decision: string): Promise<any>;
    getBlockedIps(): Promise<any>;
    /** @param {string} hash */
    deleteBlockedIp(hash: string): Promise<any>;
    trustCurrentIp(): Promise<any>;
    /** @param {string|number} id */
    revokeSessionIp(id: string | number): Promise<any>;
    /** @param {string|number} id */
    switchImposter(id: string | number): Promise<any>;
    /** @param {string} token */
    verifyTurnstile(token: string): Promise<any>;
    /** @param {string} username */
    devLogin(username: string): Promise<any>;
    testProtected(): Promise<any>;
    /** @param {string} name */
    createBotToken(name: string): Promise<any>;
    getBotTokens(): Promise<any>;
    /** @param {string|number} id */
    deleteBotToken(id: string | number): Promise<any>;
    getProvidersResponse(): Promise<Response>;
    /**
     * @param {string} approvalId
     * @param {string} approvalToken
     */
    pollLoginApprovalResponse(approvalId: string, approvalToken: string): Promise<Response>;
    /** @param {string} username */
    generateScratchResponse(username: string): Promise<Response>;
    /** @param {object} body */
    verifyScratchResponse(body: object): Promise<Response>;
    /** @param {string} email */
    initiateEmailResponse(email: string): Promise<Response>;
    /** @param {object} body */
    verifyEmailResponse(body: object): Promise<Response>;
    initiatePasskeyResponse(body?: {}): Promise<Response>;
    /** @param {object} body */
    verifyPasskeyResponse(body: object): Promise<Response>;
    /** @param {object} body */
    initiateNyaitterResponse(body: object): Promise<Response>;
    /**
     * @param {string} provider
     * @param {object} body
     */
    verifyProviderResponse(provider: string, body: object): Promise<Response>;
    /**
     * ログアウトします。
     *
     * @returns {Promise<{ message: string }>}
     */
    logout(): Promise<{
        message: string;
    }>;
    /**
     * ログイン中のユーザー情報を取得します。
     *
     * @param {import('../NyaitterClient.cjs').RequestOptions} [options]
     * @returns {Promise<{ user: object, isBot: boolean, tokenType: string }>}
     */
    getMe(options?: import('../NyaitterClient.cjs').RequestOptions): Promise<{
        user: object;
        isBot: boolean;
        tokenType: string;
    }>;
    /**
     * 連携されているサブアカウント一覧を取得します。
     *
     * @returns {Promise<{ accounts: object[] }>}
     */
    getAccounts(): Promise<{
        accounts: object[];
    }>;
    /**
     * 操作対象のアカウントを切り替えます。
     *
     * @param {object} params
     * @param {number} params.accountId - 切り替え先のアカウント ID
     * @param {number} [params.userId] - 切り替え先のユーザー ID
     * @returns {Promise<{ success: boolean, user: object }>}
     */
    switchAccount(params: {
        accountId: number;
        userId?: number;
    }): Promise<{
        success: boolean;
        user: object;
    }>;
    /**
     * 記憶済みアカウントを解除します（provider連携の解除ではありません）。
     *
     * @param {number} accountId - 解除するアカウント ID
     * @returns {Promise<{ success: boolean }>}
     */
    unlinkAccount(accountId: number): Promise<{
        success: boolean;
    }>;
    /**
     * アクティブなログインセッション一覧を取得します。
     *
     * @returns {Promise<{ sessions: object[] }>}
     */
    getSessions(): Promise<{
        sessions: object[];
    }>;
    /**
     * 指定したログインセッションを取り消しします。
     *
     * @param {string} sessionId - セッション ID
     * @returns {Promise<{ success: boolean }>}
     */
    revokeSession(sessionId: string): Promise<{
        success: boolean;
    }>;
}
