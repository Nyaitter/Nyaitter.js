/** @typedef {{ limit?: number, cursor?: string }} FolderPage */
export type FolderPage = {
    limit?: number;
    cursor?: string;
};
export declare class BookmarkFoldersAPI {
    _client: import("../NyaitterClient.cjs").NyaitterClient;
    /** @param {import('../NyaitterClient.cjs').NyaitterClient} client */
    constructor(client: import('../NyaitterClient.cjs').NyaitterClient);
    /** @param {FolderPage} [page] */
    list(page?: FolderPage): Promise<any>;
    /** @param {string} name */
    create(name: string): Promise<any>;
    /** @param {string} id @param {string} name */
    update(id: string, name: string): Promise<any>;
    /** @param {string} id */
    delete(id: string): Promise<any>;
    /** @param {number} postId @param {string} folderId */
    movePost(postId: number, folderId: string): Promise<any>;
    /** @param {string} id @param {FolderPage} [page] */
    posts(id: string, page?: FolderPage): Promise<any>;
}
