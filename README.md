# 跨年夜 魔鬼的計謀：玩家網頁

靜態網站（GitHub Pages）＋ Firebase（Firestore、Authentication）。

- `index.html`：網頁本體
- `config.js`：Firebase 設定（公開資訊）
- `fb.js`：由 `src/fb.js` 用 esbuild 打包的 Firebase SDK（`npx esbuild src/fb.js --bundle --minify --format=iife --target=es2019 --outfile=fb.js`）
- `firestore.rules`：資料存取規則，要貼到 Firebase 主控台 Firestore > 規則
- 本機測試：`firebase emulators:start --only auth,firestore`，網址加 `?emu=127.0.0.1`
- 分帳（`#split`）：帳目在 `split/{id}`，人員固定五位，用頭像代號（jack、tina、ariel、kevin、ching）記，不受重置、換密碼影響。刪除只是標記 `del`，主持人的「刪除所有紀錄」也是，所以規則不開放真的刪除。
- Flip 7 計分器（`#score-flip7`）：每個人只寫自己的 `players/{pid}.f7.r1、r2…`（主持人可以幫別人寫），用欄位路徑更新，所以不會互相蓋掉。大家都按「這回合完成」就換下一回合。每手牌記著是哪一場（`epoch.round.f7`），重置遊戲或「全部歸零」（`config/game.f7` 加 1）之後舊的就不算。不用改 `firestore.rules`。算法照官方順序：數字牌相加 → ×2 只乘數字牌 → 加分牌 → 翻滿 7 張 +15，爆牌 0 分。
- 跨年夜回顧（「我的任務」最上面的金色按鈕）：結果公布後才出現，每個人只看得到自己的。內容在手機上現算（自己的任務、照片、留言、名次），不寫入任何資料，不用改 `firestore.rules`。成功或失敗的算法和 `missionStats` 一樣。
- 結算：布袋 ＋ 累積任務成功每張 2 皮斯（`ACC_PTS`）− 失敗或未完成每張 1 ＋ 任務王 3 ＋ 手動調整，最低 0，再加預言命中每人 1。立即任務的 1 皮斯當場拿進布袋，不在這裡加。公布時把結果存進 `config/results`，改算法後要重新公布才會變。
