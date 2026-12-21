# 滿身是福｜2027 羊年賀卡

這是第十九版的靜態網站原始碼，對應版本 d2691ca7bb43c7bc435b1db6e1f2ae683ec7bb0a。

## 在 Mac 預覽

將整個 blossom-lamb-2027 資料夾放到 ~/projects。可直接打開 dist/index.html。若瀏覽器限制本機字型或圖片下載，且已安裝 Python 3，可在終端機執行以下指令。

```sh
cd ~/projects/blossom-lamb-2027
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

在瀏覽器開啟 http://127.0.0.1:8080/ 。按 Control+C 停止預覽。

## 修改網站

- dist/index.html 包含頁面、按鈕和樣式。
- dist/details.js 包含祝福語、花開隨機抽取與視角操作。
- dist/app.js 包含場景、動作、花田、互動、音效和桌布輸出。
- dist/geometry.js 與 dist/botanics.js 包含網頁使用的模型資料。
- dist/start.js 載入主程式。Three.js、背景圖、字型和授權檔也放在 dist 內。

字型只收錄現有文案所需的部分字元。新增文案時請確認字型包含新增的字。這份本機副本與線上網站各自獨立，修改後不會自動發布。專案不含 Blender 工作檔或參考影片。
