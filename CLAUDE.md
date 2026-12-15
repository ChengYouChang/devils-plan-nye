# 工作規則

- 這是「跨年夜 魔鬼的計謀」的玩家網頁。GitHub Pages 從 `main` 直接發布，push 到 main 約 1–2 分鐘生效。
- **所有修改都走 PR**：開分支 → 修改 → 本機模擬器測試（見 README）→ 開 PR →
  交給 `code-reviewer` 角色（`.claude/agents/code-reviewer.md`）嚴格審查 → 修正所有 blocker 與 should fix →
  再審到 APPROVE → 自行 squash 合併。使用者已授權審過即可合併，不用再問。
- 修改 `firestore.rules` 時，合併後要請使用者把新規則貼到 Firebase 主控台「Firestore > 規則」發布（無法自動部署）。
- 使用者看的文字用繁體中文，淺顯、少但書。
- 其他 thread 可能同時改 `index.html`：開分支前先 pull，合併前再 rebase。
