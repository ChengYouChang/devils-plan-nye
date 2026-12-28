# 跨年夜 魔鬼的計謀：玩家網頁

靜態網站（GitHub Pages）＋ Firebase（Firestore、Authentication）。

- `index.html`：網頁本體
- `config.js`：Firebase 設定（公開資訊）
- `fb.js`：由 `src/fb.js` 用 esbuild 打包的 Firebase SDK（`npx esbuild src/fb.js --bundle --minify --format=iife --target=es2019 --outfile=fb.js`）
- `firestore.rules`：資料存取規則，要貼到 Firebase 主控台 Firestore > 規則
- 本機測試：`firebase emulators:start --only auth,firestore`，網址加 `?emu=127.0.0.1`
- 分帳（`#split`）：帳目在 `split/{id}`，人員固定五位，用頭像代號（jack、tina、ariel、kevin、ching）記，不受重置、換密碼影響。刪除只是標記 `del`，主持人的「刪除所有紀錄」也是，所以規則不開放真的刪除。
