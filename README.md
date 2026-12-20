# 苗栗公館｜紅棗產業探索
Gongguan Jujube Discovery 面向學生、親子與旅人。以棗紅、田野綠與手繪風格的山村插畫串起產地故事。
從首頁四個入口跳至公館歷史、生長時間軸與可展開的知識卡、五題測驗或產地資訊。答錯可練習，每題只計首次答案，結束可重玩。

## 開發
直接開啟 index.html，或在根目錄執行 `python -m http.server 8000` 後瀏覽 http://localhost:8000 。採 HTML5、CSS Grid / Flexbox、媒體查詢、動畫、原生 ES6、Intersection Observer 與 SVG。

- index.html、favicon.svg 為入口與標誌
- css/ 包含 style.css、responsive.css、animations.css
- js/ 包含 main.js、navigation.js、quiz.js
- data/quiz-data.js 依序存題目、選項、從零開始的正解索引及解析
- assets/ 分 images、icons、illustrations、fonts
- render.yaml、.gitignore、README.md、TESTING.md、SOURCES.md 為部署與維護檔

## 發布
首次建立公開庫可執行 `gh repo create gongguan-jujube --public --source=. --remote=origin --push`。已有空庫時改用 `git remote add origin <儲存庫網址>` 和 `git push -u origin main`。日後以 git add、git commit、git push 更新。
Render 新增 Static Site，連接 GitHub 的 main，根目錄留空，Build Command 為 `echo "Static site ready"`，Publish Directory 為 `.`，開啟 Auto Deploy（On Commit）。也可使用 render.yaml 建立 Blueprint，擇一即可。

GitHub Repository https://github.com/709071532-spec/gongguan-jujube

Render 正式網站 https://gongguan-jujube.onrender.com

製作團隊為公館紅棗探索專案（成員未提供），由 Codex 協作開發。參見 [資料來源](SOURCES.md) 與 [測試紀錄](TESTING.md)。

