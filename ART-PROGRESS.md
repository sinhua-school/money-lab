# 美術優化進度

## 2026-12-04｜1A 行政辦公室前庭樣板
基準 main：d4ea28982a06191c6f7330a37d8f6985c916fb46。正式頁與 main bytes 相同，現行封裝重新建置亦相同。

本批完成：生成模型屋場景 town-office-v1.png（1536×1024），接入行政職業 normal 場景；其他職業及醫療沿用原素材。SVG meet 完整保留圖片，不採 cover 裁切。文字與操作仍為 HTML。characters.html 同步樣板。沒有改動財務引擎、存檔、收入、機率或獎勵。

生成：內建圖像工具。提示詞重點：溫暖黏土模型屋、台灣街區行政辦公室、綠屋頂、奶油牆、木門、左上柔光、前庭留白、無人物無文字無UI。

驗證：reserve.test.cjs（8局壓力流程）、audit.test.cjs（60局小遊戲及醫療/月末帳務）、evolution.test.cjs（32局、793次連鎖事件）通過。game-look.js 語法通過。Chromium 展示頁實際確認圖片完整、人物腳底在前庭、思考和事件表情可切換。預覽伺服器 live reload 會破壞 inline SVG 字串，因此預覽採 src 外部模組；發布仍採建置成品。尚未 iOS/電子白板實機驗證。

邊界：本批只完成場景子批次，不宣稱已完成完整公仔重製、四態連續步態或跨裝置驗收。現有公仔與新場景材質仍有落差。

下一批：1B 一位行政成人完整公仔重製與四態動作，先解決步態、陰影、材質一致性，再擴充職業。不得直接跳至第三階段。

提交：本文件隨「Add office model-house scene pilot」同一提交發布；精確 SHA 可查本文件 git log。
現行原始碼：source-evolution-20261202.zip（已更新），解壓後執行 python scripts/build.py。
