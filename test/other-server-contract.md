# SDK / Server 契約照合（担当 API）

各ルートを呼び出す SDK メソッドを示す。登録一覧は `node --test test/other-server-contract.test.js` で確認できる。

| API / Server登録ルート | SDK対応 |
|---|---|
| `GET /spaces/:spaceId` | `calls.getStageMembership` |
| `PATCH /spaces/:spaceId` | `calls.updateStageVisibility` |
| `POST /spaces/:spaceId/leave` | `client.request('POST', path)` |
| notifications `GET, POST /notifications`, `GET /notifications/unread`, `PUT /notifications/:id/read`, `PUT /notifications/:id/clicked`, `DELETE /notifications/:id`, `PUT /notifications/read-all`, `PUT /notifications/click-all`, `PUT /notifications/read-by-post` | `list`, `create`, `getUnreadCount`, `markAsRead`, `markAsClicked`, `delete`, `markAllAsRead`, `markAllAsClicked`, `markAsReadByPost` |
| calls `GET, POST /calls/stages`, `GET, PATCH /calls/stages/:id`, `POST /calls/stages/:id/guest-session`, `DELETE /calls/stages/guest-session`, `GET /calls/dm/:id` | `listStages`, `createStage`, `getStage`, `updateStage`, `createGuestSession`, `deleteGuestSession`, `getDmCall` |
| `GET /calls/stages/live` | `client.request('GET', path)` |
| polls `GET /polls/:pollId`, `POST /polls/:pollId/vote` | `get`, `vote` |
| push `GET /push/config`, `POST /push/subscriptions`, `DELETE /push/subscriptions`, `POST /push/handoff/verify` | `getConfig`, `subscribe`, `unsubscribe`, `verifyHandoff` |
| imposters `GET, POST /imposters`, `POST /imposters/:imposterId/members`, `PATCH, DELETE /imposters/:imposterId/members/:memberId`, `DELETE /imposters/:imposterId` | `list`, `create`, `addMember`, `updateMemberRole`, `removeMember`, `delete` |
| ranking `GET /ranking/me`, `GET /ranking/:type` | `getMe`, `get`（`getFollowers`, `getPosts`, `getLikes`, `getStars` は同ルートの convenience wrapper） |
| `GET /ranking/daily/:scope/:metric` | `client.request('GET', path)` |
| rules `GET /rules` | `RulesAPI.get`; `SystemAPI.getRules` も同ルート |
| ui `GET /ui/summary` | `getSummary`; `SystemAPI.getUiSummary` も同ルート |
| oembed `GET /oembed` | `get`; `SystemAPI.getOembed` も同ルート |
| url-cards `GET /url-cards` | `get`; `SystemAPI.getUrlCard` も同ルート |
| system `GET /status` | `getStatus`, `getStatusResponse` |
| `GET /lists/:listId/members/match` | `lists.matchMembers(listId, userIds)` |
