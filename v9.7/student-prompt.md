# Kinmen AgeTech V9.7｜學生 MD 教學指令

## 本版教學入口（2026-12-17 補正）
- [開啟 V9.7 遊戲](https://chaio888888.github.io/kinmen-agetech/v9.7/index.html)
- [閱讀／複製學生指令](https://chaio888888.github.io/kinmen-agetech/v9.7/student-prompt.html)
- [下載 V9.7 MD 原檔](https://chaio888888.github.io/kinmen-agetech/v9.7/student-prompt.md)
- [版本總表與 QR Code](https://chaio888888.github.io/kinmen-agetech/#v9.7)

![左：遊戲 QR Code；右：MD QR Code](https://chaio888888.github.io/kinmen-agetech/v9.7/teaching-qr.svg)

**本版摘要：** 根據23秒錄影改善左手漏計，自動辨識、手動切換、雙線防誤計；保留學生創作。

下方保留歷史教學指令；若有前版規格，以本版新增及修正條款為優先。

---
- 根據使用者約23秒實機錄影：反覆揮手、參考線出現但計數維持0，畫面提示右側未到達。原版預設右手且必須先碰指定側，可能造成左手漏計；不能由錄影直接確認模型內部座標。
- 預設自動識別移動中的手，根據相對人體中心的連續位移鎖定，暫時遮擋保留手別，切換手時重新建立起點，不跨手算數。亦可手動指定左、右手，遊戲中可切換。
- 任一側可建立起點；之後每次觸及對側計一次。手靠近鏡頭同時碰兩線時以手掌中心位移防止抖動誤計。保留外臂嚴格跨線和耳線外擴。
- 以手指、手掌、手腕及近端前臂感測，姿勢腕點輔助配對。保持原先 V9.6 的十項航海設計、四素材、隨機與套用、一般模式、聲音、取景、航線及成果卡。
- 估算距離非臨床測量。程式模擬回歸不等同 iPhone 真實鏡頭實測。
