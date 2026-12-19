# V3.0 邏輯回歸測試
2026-12-19

# iConsole Plus AI 羽球 V3.0｜中心校正、三級落點、手臂軸距與連續訓練
2026-12-19｜蔣琦瑤老師
- 校正只顯示中央參考線，不顯示左側第一球或 NEXT；先左右輕揮3次，後續3秒在舒適範圍向鏡頭前伸、到自定義下巴高度，保存掌面尺度與畫面高度參考。未取得有效伸展尺度仍可初階遊戲；中階／奧運需要重新校正。非實際三維距離：固定手機，相對尺度受掌形、轉動、遮擋、鏡頭移動影響。
- 初階：真實掌腕同步揮動或經連續比例擴大確認的前伸即可出球，4格容忍寬度，實際落點進框才得分。中階3格並要求前伸／高度至少50%，奧運2格並要求兩者至少90%。寬度在邊界平移保證4/3/2個35遊戲單位。保留方向對應，三級隨時切換、靜止不出球。高階不是競技測試標準。
- 可調肩到肘30、肘到腕25、腕到拇指10 cm（165 cm教學參考比例，可按身高帶入或自行量測輸入）；前伸參考30 cm自行量測修改。左右分開，沿完整可見骨架計算2D方向＋輸入段長模型，記錄伸出、收回、上升、下降、路徑、完整來回（先伸後縮各5 cm）、峰均速度、加速度、估計外部慣性力及重力正功 J，功率 W；非實測三維力學或人體總能耗。前伸另依掌面尺度校正估算，不與平面路徑相加。缺失關節不補造。
- 球拍85g=0.085kg，另100g；水瓶150/350/600/1000mL（僅水重，不含瓶身）；虛擬啞鈴0.25/0.5/0.85/1/2kg。請徒手玩，不要求使用任何實物負重。
- 預設一秒一拍、60次每分鐘；可選1/2/3/5/10分鐘。預設到目標仍記錄，直至停止；可切成依設定分鐘續錄後停止或每分鐘手動繼續。每分鐘音訊提醒可休息或繼續；續錄保留相機、校正及每分鐘獨立報表。累計秒數、次數、來回、模型路徑、外部正功、成人MET-min與kcal情境估計（MET是活動假設而非由負重直接換算），歷史與CSV保留。
- V2.9 狀態、關節與歷史資料保留。合成測試通過中心、4/3/2格、前伸／高度判定、前伸一次不重複、連續2分鐘與相機不中斷、靜止不出球等。在iPhone上的實際精度尚待驗收。

## Node VM 合成測試（不代表真機攝影精度）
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
PASS V3.0 beginner verified wrong-side stroke counts but misses target
PASS V2.4: endpoint projection identical regardless of swing length; wide casual and narrow advanced windows.
PASS: authentic palm anchor available, wrist required for action; pose-only rejected; two unique role buttons.
PASS: calibrated receiver remains still without return; palm enters target then genuine outward movement returns once.
PASS V2.7: palm center anchor, 21-point hand skeleton, no shoulder or elbow required, moving fingertips not treated as translation, stable and mirrored side identification.
PASS V2.7: three live presets, zero timer/score/cadence reset, loose vertical motion and height-independent receiving
PASS V2.7: calibrated continuous two-step stroke, stationary hold does not repeat
PASS V2.7: palm anchor and thumb fallback
PASS V2.9: repeating stationary jitter, stationary wrist with moving palm, true stroke, hold, missing joint stats
PASS V2.9: known synthetic joint angles, ROM, angular velocity, path, speed and no uncalibrated metres
PASS V3.0: center calibration, exact 4/3/2-cell widths, relative depth and height gates, 65 cm modeled arm and 85 g load
PASS V3.0: planned two-minute automatic recording, preserved stream, two saved rounds and cumulative 120 seconds
PASS V3.0: consistent palm enlargement detects a forward gesture once; static palm does not launch

```
