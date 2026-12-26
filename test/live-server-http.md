# 隔離Server実HTTPテスト

隣の `../Server` とその依存パッケージを用意し、`node --test test/live-server-http.test.js` を実行する。テスト用の Server は `127.0.0.1` の空きポートで起動し、一時ファイルは終了時に削除する。

| Route | 実行した条件 | 結果 |
|---|---|---|
| `GET /health` | Server起動待ち | 200で起動確認 |
| `GET /status` | 匿名 | `server=ok`、database状態・auth_methodsを確認 |
| `GET /ui/summary` | 匿名 / 有効session | 401 / notification・DM未読数が数値 |
| `GET /auth/me` | 匿名 / 不正token / 有効session | 匿名・不正は401、Alpha session成功payloadにuser ID |
| `GET /users/me/status` | 有効session | 成功payload object |
| `GET /auth/providers` | 匿名 | provider設定payloadを取得 |
| `GET /auth/sessions` | 匿名 / 有効session | 401 / session一覧。生tokenを含まないことを検証 |
| `DELETE /auth/sessions/:sessionId` | 所有ユーザー / 存在しないID | 追加session失効成功 / 404 |
| `GET /auth/blocked-ips` | 有効session | `blocked_ips`配列 |
| `DELETE /auth/blocked-ips/:ipHash` | 不正hash | 400 |
| `POST /auth/login-security/trust-current-ip` | 有効session | success |
| `GET /users/:userId/status` | 匿名 / 一般ユーザー / 管理者 | 401 / 403 / status成功 |
| `PUT /users/:userId/status` | 一般ユーザー / 管理者 | 403 / shadow=true,false更新成功 |
| `POST /users/:userId/trust-moderation` | 一般ユーザー / 管理者 | 403 / 不正reason 400 / ban・unban成功 |
| `PUT /users/:userId` | 管理者 | 不在ユーザー404 / Betaのverify等更新成功 |
| `POST /users/:userId/note-outcome-retract` | 管理者 | 存在しない実績404 |
| `POST /reports` | 匿名 / 不正target kind / 有効user target | 401 / 400 / report作成成功 |
| `GET /reports` | 一般ユーザー / 管理者 | 403 / reports配列 |
| `GET /reports/assigned` | 管理者 | reports配列 |
| `GET /reports/:id` | 管理者 | 作成reportの詳細取得 |
| `POST /users/me/account/delete/prepare` | 匿名 / 有効session | 401 / 一時confirmation token発行 |
| `DELETE /users/me/account` | 不正confirmation / 正しいconfirmation | 400 / fixtureアカウント削除成功 |
| `GET /auth/me` | account削除後、現行・追加Bearer token | ともに401 |
| `POST /posts` | 匿名 / 空content / 有効content | 匿名401、空contentは非2xx、投稿はqueued成功 |
| `GET /posts` | 投稿キュー処理後、`tab=all` | 投稿が一覧に現れるまでpollし取得 |
| `GET /posts/:id` | 作成した投稿 | id/contentが一覧の投稿と一致 |
| `GET /dm` | 匿名 | 401 |
| `POST /dm` | AlphaがBetaを含むDMを作成 | 成功、DM IDを取得 |
| `GET /dm/:dmId` | Alpha member / Outsider non-member | member成功、outsiderは403 |
| `POST /dm/:dmId/messages` | 暗号化されたメッセージ / 空content | 暗号化データが一致 / 非2xx |
| `GET /dm/unread-counts` | Beta session | 成功payloadに`unread_total` |
| `GET /dm/unread` | Beta session | 未読総数がマップの合計と一致し、既読後0 |
| `POST /dm/keys/challenge/answer`、`POST /dm/keys/setup`、`GET /dm/keys/material` | セッション | キーコード設定後に `proved: true` |
| `POST /dm/:dmId/keys` | 承認済みメンバー | 会話鍵の版を取得 |
| `POST /dm/:dmId/messages/:messageId/reactions`、`DELETE /dm/:dmId/messages/:messageId/reactions` | 承認済みメンバー | リアクションの追加と解除に成功 |
| `GET /dm/keys` | 匿名 / セッション | 401 / 登録前は空、更新後は新しい鍵を取得 |
| `POST /dm/keys` | 匿名 / 設定前 / 短い鍵 / 有効な鍵 | 401 / 403 / 400 / 更新成功 |
| `GET /dm/find` | AlphaがBetaを検索 | 作成した1対1 DMのIDを取得 |
| `POST /dm/:dmId/accept` | non-member / 招待されたBeta | 403 / success |
| `POST /dm/:dmId/decline` | 匿名 / 存在しないDM / 承諾済み / 招待待ち / 辞退後 | 401 / 404 / 400 / success・メンバーから除外 / 403 |
| `PUT /dm/:dmId` | hostが辞退者を再招待 | メンバーに再追加され、本人は承認待ち。受諾後は承認待ち解除・既読可能 |
| `GET /dm/:dmId` | 編集後、承諾済みmemberの `mark_read=0` / `1`、non-memberの `1`、招待待ちmemberの `1` | 編集内容を再取得、未読維持 / 未読0 / 403 / pendingのまま |
| `PUT /dm/:dmId` | non-host / host | 403 / タイトル更新応答 |
| `PATCH /dm/:dmId/messages/:messageId` | 非作者 / 空content / 作者 | 403 / 400 / 暗号化データが更新される |
| `POST /dm/:dmId/read` | 未承諾member / non-member / 承諾済みBeta | 403 / 403 / success、DM別未読数が0に変化 |
| `POST /dm/:dmId/leave` | Beta | success、以後の詳細取得は403 |
| `DELETE /dm/:dmId` | non-host / host | 403 / success、以後の詳細取得は404 |
| `GET /spaces/:spaceId` | 公開ステージ | 詳細と初期チャンネルを取得 |
| `PATCH /spaces/:spaceId` | オーナー以外 / オーナー | 403 / 非公開へ変更 |
| `POST /spaces/:spaceId/leave` | 参加者 / 再実行 / オーナー | `removed: true` / `removed: false` / 409 |
| `GET /groups` | session | 作成groupを一覧で確認 |
| `POST /groups` | 匿名 / 空name / 有効入力 | 401 / 400 / 作成成功、system roles初期化を確認 |
| `GET /groups/mine` | owner | 作成groupを確認 |
| `GET /groups/:groupId` | outsider | group payloadを確認 |
| `GET /groups/:groupId/roles` | owner | 初期化system rolesを確認 |
| `POST /groups/:groupId/join` | Beta | membership作成成功 |
| `PATCH /groups/:groupId` | non-owner member | 403 |
| `POST /groups/:groupId/invites` | ownerがOutsiderへ招待 | 招待作成と通知自動生成を確認 |
| `GET /notifications` | anonymous / recipient | 401 / 招待通知とunread数を確認 |
| `POST /notifications` | recipient id不正 / server-generated type | 400 / 403 |
| `GET /notifications/unread` | recipient | 件数payloadを確認 |
| `PUT /notifications/:id/read` | 他人 / recipient | 404 / 成功 |
| `PUT /notifications/:id/clicked` | recipient | `clicked:true` |
| `PUT /notifications/read-all` | recipient | success |
| `PUT /notifications/click-all` | recipient | success |
| `DELETE /notifications/:id` | recipient | success |
| `GET /notes/reason-tags` | anonymous / 無効side / Beta | 401 / 400 / tags配列 |
| `POST /posts/:postId/notes` | 空content / 有効content | 400 / 201、note payload確認 |
| `GET /posts/:postId/notes` | 作成者 | 作成noteを確認 |
| `POST /notes/bulk` | 作成者 / anonymous / 空配列 | 一括取得で同じnoteを確認、存在しないIDは `missing_post_ids` / 401 / 400 |
| `POST /notes/:noteId/ratings` | note作者自身 | 400（自己評価拒否） |
| `DELETE /notes/:noteId` | 閲覧権限なし / 作成者 | 404 / success |
| `GET /calls/stages`、`POST /calls/stages`, `GET /calls/stages/:id`, `PATCH /calls/stages/:id`, `DELETE /calls/stages/guest-session` | ゲスト / オーナー / オーナー以外 | 公開ステージを作成・取得 / 終了に成功 / 更新は403 |
| `GET /polls/:pollId` | 匿名（存在しないID / 不正ID / 実在） | 404 / 400 / poll payload |
| `POST /polls/:pollId/vote` | 匿名 / 空option / 有効option / 存在しないID | 401 / 400 / total_votes・my_votes更新と再取得での永続確認 / 404 |
| `GET /ranking/me` | 匿名 / 有効session | 401 / followers・posts・likes・starsのobject |
| `GET /ranking/:type` | followers・posts・likes・stars / 不正type | `data`配列 / 400 |
| `GET /rules` | 匿名 | `success`・`rules`文字列・`updated_at` |
| `GET /oembed` | url無し / 存在しない投稿 / 実在投稿 | 400 / 404 / `type=rich`・`html`・`provider_name=Nyaitter` |
| `GET /url-cards` | 匿名 / url空 | 固定応答card（`title`一致） / `card=null` |
| `GET /push/config` | 匿名 / 有効session | 401 / `enabled=true`・vapid公開鍵・`subscription_count` |
| `POST /push/subscriptions` | 同じオリジンで不正な鍵 / 有効な購読 | 400 / `{success:true}`と`subscription_count`増加 |
| `DELETE /push/subscriptions` | Originなし / 無効なURL / 登録済みURL | 403 / 400 / `{success:true}`と件数復帰 |
| `GET /uploads/storage` | 匿名 / 有効session | 401 / `limit_bytes`・`files`配列 |
| `POST /uploads` | fileName無し / 1x1 PNG | 400 / 保存された`id`とstorage一覧への反映 |
| `POST /uploads/prepare` | 空body / 有効入力 | 400 / `id`発行 |
| `PUT /uploads/:id` | 発行済みIDへ本体PUT | 2xx |
| `DELETE /uploads` | 空fileIds / 他人のkey / 自分のfile | 400 / 403 / `{success:true, deleted_count:1}` |
| `GET|POST /imposters`, `POST|PATCH|DELETE /imposters/:id/members/:memberId`, `DELETE /imposters/:id` | 匿名 / owner / 非owner | 401 / 作成・一覧・member追加・role変更・削除 / 4xx |
| `GET /verification-applications/me`, `POST /verification-applications` | 匿名 / 未申請 / 申請後 / 二重申請 | 401 / `application=null` / `assigned` / 400 |
| `GET /appeals/me`, `POST /appeals` | 匿名 / 非凍結 / 凍結中 / 空description / 二重提出 | 401 / 403 / `appeal=null` / 400 / 400 |
