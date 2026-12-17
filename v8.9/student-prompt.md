# Kinmen AgeTech V8.9｜學生 MD 教學指令

## 本版教學入口（2026-12-17 補正）
- [開啟 V8.9 遊戲](https://chaio888888.github.io/kinmen-agetech/v8.9/index.html)
- [閱讀／複製學生指令](https://chaio888888.github.io/kinmen-agetech/v8.9/student-prompt.html)
- [下載 V8.9 MD 原檔](https://chaio888888.github.io/kinmen-agetech/v8.9/student-prompt.md)
- [版本總表與 QR Code](https://chaio888888.github.io/kinmen-agetech/#v8.9)

![左：遊戲 QR Code；右：MD QR Code](https://chaio888888.github.io/kinmen-agetech/v8.9/teaching-qr.svg)

**本版摘要：** 恢復 V8.2 觸線判定，保留耳肩參考線，取消身體骨架，僅顯示手部骨架。

下方保留歷史教學指令；若有前版規格，以本版新增及修正條款為優先。

---
使用者指定：感測以 V8.2 為準，畫面以 V8.7 為準，保留耳到耳及肩到肩橘色直線，只取消原本身體骨架定位點。V8.8 自由位移版另存不覆蓋。

- 使用 V8.2 同一 MediaPipe Holistic 模型及原感測條件：手指、手掌、手腕與近腕前臂任一點碰線；不限制高度，不要求整手越線；預設容許範圍 0.055、防重複 65ms、左右交替計次。
- 耳、肩定位仍由原系統在背景處理。身體、肩、肘、前臂定位線及圓點不再顯示；保留真正手部21點及手指連線。
- 橘色直線保留，依 V8.2 動態定位，短暫定位失效時保留上一組參考線畫面但不計次。感測點與鏡頭裁切映射同 V8.7。
- V8.7 直式滿版、彩色白框數據、純骨架/實景切換、無框雙島航線、底部進度、校正設定和音效全部保留。
- 驗收：耳與肩兩種模式、各姿勢碰線、兩側交替、快速回程、實景及骨架切換。實際手機成功率須重新測試；此為 V8.2 教學重建程式，不是原 Wix 源碼。
