## Ver.1.1.54.7 — 総合品質チェック
- カメラの非同期撮影停止処理と看板ゲーム進捗の異常値対策。詳細は QA-1.1.54.7.md。

## Ver.1.1.46.0 — UIリニューアル完成候補
- ホーム、ゲーム一覧、探偵、図鑑、マイルーム、スマホ向けUIを統合。
- ゲーム一覧への遷移をリリース監査対象に追加。保存形式・SQLは変更なし。
- 公開前に実機・外部サービス確認が必要。

## Ver.1.1.45.1 — ポンポン探偵 Season 1 完成版
- ホームの紹介と探偵事務所の完成版表記を更新。全30事件、保存形式、報酬は維持。
- 公開前に実機操作と外部サービスの確認が必要。

## Ver.1.1.43.7 — Season 1 RC
- バージョン更新、古いテスト期待値4件を修正。124テストファイル合格。
- 実機・総合プレイ確認は正式公開前に実施。

## Ver.1.1.43.6
- 全30事件の導入文、主要3キャラクターの会話表現、解決済み記念カード一覧とPNG保存。

# Ver.1.1.43.2
- 第2〜8話の汎用証拠14件を個別化。全30話に依頼人表示。
- オプトインのオリジナルBGMと事件解決記念カード。
- 保存ID・報酬・判定は維持。

# Ver.1.1.42.9
- ポンポン探偵 第21〜25話追加。新事件は再聞き込み2件と証拠2点が必要。
- 既存の事件ID・報酬・保存形式を維持。

## Ver.1.1.42.5
- ポンポン探偵 第15〜20話追加。全20事件、初回報酬合計1000。進捗メーターを事件数に連動。

## Ver.1.1.42.4
- 探偵手帳の後日談を端末に保存、難易度・解決率・ヒント・会話フェード追加。

# Ver.1.1.12
Adventure: eight world-specific modifiers, visible hazards, second-phase triple projectiles, phase indicator. Existing 50 stages and rewards retained. Unique boss models and full-clear reward not added. Browser/device testing pending.

## 1.1.13
- Primary action colors, race start overlay, climb directional pad and goal text. Grip unchanged.

## 1.1.14
- Feedback dialog: local preview, copy, JSON export and native sharing where supported. No automatic transmission. Recent screen and error categories only; no raw URLs or stack traces.

## 1.1.15
Grip gauge, existing scoring retained, release animation 0.22s, catch feedback.

## Ver.1.1.16
- インベーダー自動発射切替、ステージ4で3方向弾、7で貫通弾。アイテム優先。
- 93テスト成功。実機未確認。

## 1.1.17
- 空中から上入力ではしごを掴む。昇降時の終点判定修正。START待機とGOAL旗追加。

## Ver.1.1.18
脱出パズル100面の依存関係を優先した配置生成。既存ギミックとクリア記録を維持。

## Ver.1.1.19
Adventure and climb stage selectors show locked and cleared stages. Existing highest clear and climb legacy unlock preserved. Localhost ?devStages=1 enables all stages for testing.

## 1.1.20
Pinball adaptive substeps, collision radii matching artwork, animated flippers, center overlap recovery. No full CCD.

## 1.1.21
Optional Three.js pinball display, 10 existing table layouts, raised rails/bumpers/flippers, fever lighting, 2D fallback. Physics unchanged.

## 1.1.22
Varied terrain, moving platform axes, enemy mixes and platform colors. Stage IDs retained.

## Ver.1.1.23
全50体の一人称・価値観・苦手・日課・演説を追加。図鑑に表示、既存10体の投票画面に演説を表示。

## Ver.1.1.24
- 400 character-specific lines; room conversation and monologues prioritize new voices.
- Legacy collection IDs retained; feedback version corrected.

## 1.1.25
- 20 new four-panel episodes, genre filtering and search; existing episode IDs retained.

## Ver.1.1.26
- Town proximity greetings (nearest resident within two tiles), quest markers, targeted tap-to-talk path and time-specific dialogue. Existing quests and saves retained.

## Ver.1.1.27
- Automatic treasure pickup on walking, destination marker, pickup and walking animations, keyboard cancels automatic movement. Existing manual pickup and save schema retained.

## 1.1.28
- Six distinct building facades and six themed facility interiors. Existing map, actions and saves unchanged.

## Ver.1.1.29
Town edit mode, five decorations, road/grass paint, erase, reset and existing town save integration. Buildings and treasures protected; all decorations passable.

## Ver.1.1.30
全50体の日課・家具優先移動・時間帯別選択・専用セリフ。既存の共有行動と保存形式を維持。

## Ver.1.1.31
- 2–3 character gatherings: meals, TV, tea, conversation. Personality-based lines, temporary group movement, existing memories.

## 1.1.32
Museum exhibit walk and 30% wider race courses.

## 1.1.33
- 9ゲーム共通ポーズ、ゲーム専用仮想時計、画面非表示時の停止、再開、退出確認。旅行時計は変更なし。
- やり直しは脱出・クライム・ピンボールのみ。ブラウザ実機未検証。

## 1.1.34
- Retry failed local saves on subsequent saves, backgrounding and page exit; visible failure warning.
- Confirm in-app history navigation away from games; best-effort beforeunload warning.
- Existing save schema and manual cloud sync unchanged.

## 1.1.35
- Race accelerator, slower automatic cruise, stronger CPU, finish-time interpolation and standings. Road widths unchanged.

## 1.1.36
- 10 race items: ice, magnet, banana, rocket, star added; rank-weighted pools.
- 3D shield/status halos, projectile visuals, trap markers, boost color.
- Existing road widths and acceleration retained.

## 1.1.37
- Random destination and owned party, last departure preset, home countdown, all 50 characters eligible. Return notification respects navigation cancellation.
- 114 test scripts passed; browser/device tests pending.

## 1.1.38
- お土産100種類の個別説明、検索、発見状態フィルター、累積個数・初入手日、博物館連携。既存の抽選率は維持。

## 1.1.39
- 50 candidates, individual pledges, speeches, applause and vote reactions.
- Apply sql/ponpon_votes_50.sql before publishing. Existing votes retained.

## Ver.1.1.40
Brand lockup, new earth-inspired icon SVG and four PNG sizes, favicon, Apple touch icon, theme color, about page and draft brand/rights checklist. Existing game mechanics unchanged.

## 1.1.40.1
- Pinball center mascot and 50 event lines for ten playable heroes.
- Automatic race acceleration, removed accelerator button, retained brake.

## 1.1.40.2
バンパー5回でスロット始動。6絵柄、スコア・フィーバー・マルチボール報酬。

## 1.1.40.3
Sequential reel stops, reach message, jackpot border/confetti and chord, cumulative jackpot count in existing local save.

## 1.1.41.0
- Player-only distance-based comeback speed assistance, stronger on final lap; HUD indicator. Existing items and rewards retained. Race and version tests: 14 passed. Browser/device testing pending.

## Ver.1.1.41.1
- レーシングアイテム5種追加。順位別抽選、既存バリア・無敵判定を維持。お楽しみボックスなし。実機未確認。

## Ver.1.1.41.2
- アイテム獲得時の絵柄切替、専用アイコン・効果音、順位アップ応援、順位別ゴール演出。ゲーム効果とDBは変更なし。
- ブラウザ・実機未確認。

## Ver.1.1.42.0
ポンポン探偵：第1話、聞き込み・現場調査・証拠手帳・推理・初回報酬50コイン。途中の調査は画面内のみ保持。

## Ver.1.1.42.1
- 探偵7事件追加、解決後の選択と後日談。各初回50コイン。
- ブラウザ実機未確認。

## Ver.1.1.42.2
- 全8事件の再聞き込み、追加証言、写真、解決済み手帳、7事件の個別後日談。
- ブラウザ実機未確認。

## Ver.1.1.42.3
- ポンポン探偵 第9〜14話追加。各3証言・3証拠・再聞き込み・2後日談。初回50ポンコイン。

## Ver.1.1.42.9
- ポンポン探偵 長編5事件追加。第27〜30話は前話解決で解放。
- 全30事件、初回報酬合計1500ポンコイン。

## Ver.1.1.42.9
- 証拠の組み合わせ6事件、写真の時系列整理、調査再開マークを追加。任意の補助問題。

## Ver.1.1.43.1
- 全30事件の模式図タップ調査、依頼書、探偵事務所風ヘッダー、段階式推理ショー、任意の効果音。
- BGM、個別背景イラスト、証拠組み合わせ拡充は未実装。既存保存キー維持。

## 1.1.46.3
- Hide collapsed legacy menu; balanced explicit menu grid.
- Detective compact viewport, independently scrollable dialogue and investigation, named evidence entries.
- Device testing pending.

## 1.1.54.7
- CPU: 10 character-specific tactical profiles, advanced moves at higher difficulty, no multiplayer.
- 19 battle test files and release audit passed; device testing pending.

## 1.1.54.7
- Battle input, practice continuity and compact landscape QA fixes.
