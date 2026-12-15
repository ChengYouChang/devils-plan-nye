# 工作規則

- 這是「跨年夜 魔鬼的計謀」的玩家網頁。GitHub Pages 從 `main` 直接發布，push 到 main 約 1–2 分鐘生效。
- **所有修改都走 PR**：開分支 → 修改 → 本機模擬器測試（見 README）→ 開 PR →
  交給 `code-reviewer` 角色（`.claude/agents/code-reviewer.md`）嚴格審查 → 修正所有 blocker 與 should fix →
  再審到 APPROVE → 自行 squash 合併。使用者已授權審過即可合併，不用再問。
- 審查最多 3 輪；超過，或我不同意某個 blocker 時，停下來問使用者。
- **修改 `firestore.rules` 的 PR**（規則無法自動部署，要使用者貼到 Firebase 主控台「Firestore > 規則」發布）：
  - 只放寬或新增規則：先請使用者發布新規則，使用者確認後才合併。
  - 收緊規則：先合併，再請使用者發布。
  - 依賴新規則的 PR，在使用者確認發布前不合併。
  - 同時放寬又收緊：拆成兩個 PR，或先發布放寬的部分、合併後再發布收緊的部分。
- 跨年夜當天只合併 bug 修正。
- 使用者看的文字用繁體中文，淺顯、少但書。
- 其他 thread 可能同時改 `index.html`：開分支前先 pull，合併前再 rebase；只對自己的功能分支用 `git push --force-with-lease`，絕不 force-push `main`。
