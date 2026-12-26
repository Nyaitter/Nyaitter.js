# DM SDK / Server 契約照合

表のメソッドは `client.dm` から呼び出す。すべての操作に認証が必要。対話セッションで会話を操作する前にキーコードを設定し、確認する。

| Method / path | SDK | 入力 | 成功レスポンス（Server） | SDK照合 |
|---|---|---|---|---|
| GET `/dm/` | `list` | `limit` (default 50, max 100), `offset` (default 0) | `{dm,members,unread_total}` | query既定値一致 |
| GET `/dm/unread` | `getUnreadCount` | — | `{unread_count}` | 一致 |
| GET `/dm/unread-counts` | `getUnreadCounts` | — | `{unread_total,unread_by_dm}` | 一致 |
| GET `/dm/find` | `find` | `user_id` 必須・非負整数 | `{dm:null}` または `{dm}` | 一致（query変換） |
| GET `/dm/keys` | `getKeys` | 任意 `user_ids` (comma-separated) | `{keys}`。E2E無効時410 | 一致 |
| POST `/dm/keys` | `setKey` | `public_key` 必須、長さ10–2048 | `{success:true}`。E2E無効時410 | 一致 |
| GET `/dm/keys/material` | `getKeyMaterial` | — | キーコード設定とセッションの確認状態 | |
| POST `/dm/keys/challenge/answer` | `issueKeyAnswer` | — | `{answer}` | |
| GET `/dm/keys/challenge` | `getKeyChallenge` | — | 確認用データ | |
| POST `/dm/keys/prove` | `proveKey` | `answer` | 確認結果 | |
| POST `/dm/keys/challenge` | `rotateKeyChallenge` | `challenge` | 更新結果 | |
| POST `/dm/keys/setup` | `setupKey` | 鍵と確認用データ | `{success,version}` | |
| POST `/dm/keys/change` | `changeKey` | 新しい鍵データ | `{success,version}` | |
| POST `/dm/keys/reset` | `resetKey` | 鍵と確認用データ | `{success,version}` | |
| GET `/dm/:dmId/keys` | `getConversationKeys` | — | 会話鍵の状態 | |
| GET `/dm/:dmId/keys/:version` | `getConversationKey` | 会話鍵の版 | 自分の会話鍵 | |
| POST `/dm/:dmId/keys` | `setConversationKeys` | `version,entries` | `{created,current_version}` | |
| POST `/dm/` | `create` | `member` 非空配列（SDK `members`） | 201 `{dm,created:true}` または `{dm,created:false}` | 一致 |
| GET `/dm/:dmId` | `get` | path `dmId`; 任意 `limit,before,mark_read` | DM payload | 一致（booleanを`1`/`0`へ変換） |
| PUT `/dm/:dmId` | `updateRoom` | `title,member,host_id,post`、履歴更新時は取得した `state_version` 必須 | `{dm}` | 一致（camelCase変換）。旧クライアントが履歴を版なしで送ると400 |
| DELETE `/dm/:dmId` | `delete` | path `dmId` | `{success:true}` | 一致 |
| PATCH `/dm/:dmId/messages/:messageId` | `editMessage` | path両ID; `content` または `e2e` | `{success:true,message}` | 一致 |
| DELETE `/dm/:dmId/messages/:messageId` | `deleteMessage` | path両ID | `{success:true}` | 自分の発言のみ削除。競合時409 |
| POST `/dm/:dmId/messages/:messageId/reactions` | `addReaction` | 両IDと `reaction` | `{success,message_id,reactions,reaction_version}` | |
| DELETE `/dm/:dmId/messages/:messageId/reactions` | `removeReaction` | 両IDと `reaction` | `{success,message_id,reactions,reaction_version}` | |
| POST `/dm/:dmId/messages` | `sendMessage` | path `dmId`; body `message` object | 201 `{dm,message}` | 一致（SDK fieldsを`message`に包む） |
| POST `/dm/:dmId/accept` | `accept` | path `dmId` | `{success:true,dm}` | 一致 |
| POST `/dm/:dmId/decline` | `decline` | path `dmId` | `{success:true}` | 一致 |
| POST `/dm/:dmId/read` | `markAsRead` | path `dmId`; body任意 | `{success:true}` | 一致 |
| POST `/dm/:dmId/leave` | `leave` | path `dmId` | `{success:true}` | 一致 |

`node --test test/dm-server-contract.test.js` で SDK が送るリクエストを確認できる。
