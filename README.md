# 跨年夜 魔鬼的計謀：玩家網頁

靜態網站（GitHub Pages）＋ Firebase（Firestore、Authentication）。

- `index.html`：網頁本體
- `config.js`：Firebase 設定（公開資訊）
- `fb.js`：由 `src/fb.js` 用 esbuild 打包的 Firebase SDK（`npx esbuild src/fb.js --bundle --minify --format=iife --target=es2019 --outfile=fb.js`）
- `firestore.rules`：資料存取規則，要貼到 Firebase 主控台 Firestore > 規則
- 本機測試：`firebase emulators:start --only auth,firestore`，網址加 `?emu=127.0.0.1`
