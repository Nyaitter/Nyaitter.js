/** @typedef {{ limit?: number, cursor?: string }} ListPage */
/** @typedef {{ name: string, isPrivate?: boolean }} ListFields */
export type ListPage = {
    limit?: number;
    cursor?: string;
};
export type ListFields = {
    name: string;
    isPrivate?: boolean;
};
export declare class ListsAPI {
    _client: import("../NyaitterClient.js").NyaitterClient;
    /** @param {import('../NyaitterClient.js').NyaitterClient} client */
    constructor(client: import('../NyaitterClient.js').NyaitterClient);
    /** @param {ListPage & { ownerId?: number }} [params] */
    list({ ownerId, ...page }?: ListPage & {
        ownerId?: number;
    }): Promise<any>;
    /** @param {ListPage} [page] */
    subscriptions(page?: ListPage): Promise<any>;
    /** @param {ListFields} fields */
    create({ name, isPrivate }: ListFields): Promise<any>;
    /** @param {string} id */
    get(id: string): Promise<any>;
    /** @param {string} id @param {Partial<ListFields>} fields */
    update(id: string, { name, isPrivate }: Partial<ListFields>): Promise<any>;
    /** @param {string} id */
    delete(id: string): Promise<any>;
    /** @param {string} id @param {ListPage} [page] */
    members(id: string, page?: ListPage): Promise<any>;
    /**
     * @param {string} id
     * @param {number[]} userIds
     * @param {import('../NyaitterClient.js').RequestOptions} [options]
     * @returns {Promise<{member_ids: number[]}>}
     */
    matchMembers(id: string, userIds: number[], options?: import('../NyaitterClient.js').RequestOptions): Promise<{
        member_ids: number[];
    }>;
    /** @param {string} id @param {number} userId */
    addMember(id: string, userId: number): Promise<any>;
    /** @param {string} id @param {number} userId */
    removeMember(id: string, userId: number): Promise<any>;
    /** @param {string} id */
    subscribe(id: string): Promise<any>;
    /** @param {string} id */
    unsubscribe(id: string): Promise<any>;
    /** @param {string} id @param {ListPage} [page] */
    timeline(id: string, page?: ListPage): Promise<any>;
}
