# V2.6 邏輯回歸測試
2026-12-19

# iConsole Plus AI 羽球 V2.6｜拇指控球・單側手臂骨架
2026-12-19｜蔣琦瑤老師
- 主控點改為 MediaPipe Hands 21 點中的第 2 點（拇指掌指關節 MCP），不是五點平均，也不以肩肘、腕或指尖方向決定出球。手掌張開、握拳、側面都嘗試辨識；被遮住或出鏡則停止計次。金門 V10.32 原碼採自由手勢、移動手選擇及跨線；本版參考該思路而非直接移植依賴肩耳定位的 Holistic。
- 先啟動 Hands，Pose 以低頻補充，手掌輸入不必等待 Pose 初始化。左右手以未鏡像影像模型標籤反轉、短時位置連續性穩定，三秒三次左右揮掌選出活動手；同回合不將持手機手代入。畫出 21 點手骨架、亮黃色拇指 MCP，只有活動側肩→肘→腕；沒有肩對肩連線。Pose 與手腕不吻合或缺點則不畫該臂段；肩角定義為上臂與垂直參考的 2D 夾角，非解剖旋轉角。
- 視覺與擊球使用同一鏡像坐標，拇指點位置對應落點。目標外反向揮動達門檻時顯示真實遊戲落點與 MISS，命中後才換目標；靜止、手勢其他指頭變化、掉追蹤重入與突然跳點不能直接擊球。接球以同一拇指點進框後外推，不要求肩肘可見。
- 運動歷史保留舊版，V2.6 新記錄標註 thumb-mcp-2：路徑參考點與舊掌心不同，跨版直接比較需謹慎。沒有肩寬校正不補造公尺或肩寬速度。肩角為新定義，與舊肩線角不同。
- 以本次螢幕錄影觀察到的掌骨架間歇與長連線作為修正依據；錄影只有遊戲畫面，不能重新執行真實相機模型。合成測試驗證程式邏輯，尚未驗證 iPhone 實機、被遮住的拇指、多人雲端。

## Node VM 合成測試（不代表相機真機）
```text
PASS: guest, attack score, defense score, end report, repeated end no duplicate, history, synthetic pose mapping
PASS: guest education actions hidden, seat & consent required for teaching, teaching actions revealed
PASS: 60 one-second beats, max one hit per beat, 60 seconds end, continue round
PASS: four-corner mapping, 6.1m side, ball image-only, degenerate calibration rejected
PASS: 60 opportunities across all 11 points (5 or 6 each)
PASS: default and adjusted profile, BMI, adult MET estimate, no simulated or minor energy
PASS: 5/s 300 opportunities, one per beat, demo excluded from exercise metrics
PASS: rolling calendar days, five normalized radar scores, missing values and energy
PASS: 50 kg inertia, mass, cap, chain velocity, 4-corner distance, horizontal impulse and separate vertical GRF {"body":50,"total":92,"I":87.396,"Icap":91,"strength":50,"eta":1,"Ccom":1,"Cshaft":1,"parts":[2.234021442552742,10.702358973229229,8.857545953871222,4.049163864626845,10.170906215996956],"raw":36.01399645027699,"vr":34.21329662776314,"effMass":0.037932291666666666,"cor":0.45,"v":41.543313849924786,"userV":41.543313849924786,"impulse":0.2118709006346164,"force":52.9677251586541,"forceKgf":5.40120481088385,"radial":95.81843187234097,"ratio":0.8851674641148325,"loadIndex":20.195634221606923,"distance":3.6891733491393435,"travelTime":1,"moveSpeed":3.6891733491393435,"brakeImpulse":100,"brakeForce":500,"vertical":980.665,"verticalKgf":100,"bpClass":"平衡"}
PASS: grade, stroke and corner presets, input limits, missing denominator/time, restore baseline
PASS: round model snapshot separated from real-camera counts
PASS: default beat & result audio independent; visual GOOD and MISS states
PASS: idle penalty only at report, 1 per complete idle second, duplicates do not reduce penalty twice, score 10−4=6
PASS V2.0: stationary jitter, missing/reacquired hand, sudden jumps no launch; continuous two-step stroke launches once; idle cheer, role switching continuous clock, coach-only
PASS: wrong direction stays, pose-only landmarks blocked from launch
PASS: receive only AI serves automatically, stationary player never returns
PASS: receiver real movement returns a ball; left/right buttons preserve timer
PASS V2.5: pose does not start, 3 alternating palm movements plus 3 seconds, calibration excluded from timer and scoring, learned range maps to full court.
PASS V2.2: opposite fingertip direction never flips actual hand direction; continuous swing produces only one hit, stationary hold stays silent, per-target hits bounded by attempts, unified units, summary, serve model
PASS V2.3: role-specific quantitative coaching thresholds, missing shoulder scale remains missing
PASS V2.6: wrong-side stroke flies left and misses, correct right stroke scores and advances.
PASS V2.4: endpoint projection identical regardless of swing length; wide casual and narrow advanced windows.
PASS: authentic palm center alone sufficient, pose-only rejected; two unique role buttons.
PASS: calibrated receiver remains still without return; palm enters target then genuine outward movement returns once.
PASS V2.6: landmark 2 anchor, 21-point hand skeleton, no shoulder or elbow required, moving other fingers not treated as translation, stable and mirrored side identification.

```
