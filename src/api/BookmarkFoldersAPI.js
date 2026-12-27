/** @typedef {{ limit?: number, cursor?: string }} FolderPage */

export class BookmarkFoldersAPI {
  /** @param {import('../NyaitterClient.js').NyaitterClient} client */
  constructor(client) {
    this._client = client;
  }

  /** @param {FolderPage} [page] */
  list(page) {
    return this._client._get('/bookmark-folders', page);
  }

  /** @param {string} name */
  create(name) {
    return this._client._post('/bookmark-folders', { name });
  }

  /** @param {string} id @param {string} name */
  update(id, name) {
    return this._client._patch(folderPath(id), { name });
  }

  /** @param {string} id */
  delete(id) {
    return this._client._delete(folderPath(id));
  }

  /** @param {number} postId @param {string} folderId */
  movePost(postId, folderId) {
    return this._client._put('/bookmark-folders/posts/' + encodeURIComponent(postId), { folder_id: folderId });
  }

  /** @param {string} id @param {FolderPage} [page] */
  posts(id, page) {
    return this._client._get(folderPath(id) + '/posts', page);
  }
}

/** @param {string} id */
function folderPath(id) {
  return '/bookmark-folders/' + encodeURIComponent(id);
}
