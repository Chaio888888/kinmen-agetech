# V2.8 邏輯回歸測試
2026-12-19

# iConsole Plus AI 羽球 V2.8｜觀眾席資訊列・三欄難度・掌心對位
2026-12-19｜蔣琦瑤老師
- 依 22:41 手機錄影及 22:40 截圖，修正舊 CSS 的 .gameTop div 將難度行覆寫為直列，導致遮擋對手與目標。準備及滿版皆以三個等寬橫欄固定初階・寬容、中階・標準、奧運・嚴謹；所選紅色，實時不重設回合。
- 滿版使用獨立頂部觀眾席資訊區，容納角色、秒數、分數、難度、角度、路徑、速度、重量、命中、追蹤及 GOOD/MISS/加油提示；底部縮小操作按鈕；中間裁去原畫布多餘觀眾席，球場不被狀態框遮蓋。目標與骨架標識保留。
- 發球採掌心真實位置映射的同一落點公式，等待虛擬預測點進入指定區再觸發；藍色點顯示預測落點，黃虛線在本方提示；逆向及未到位移動不會提前發球，需持續兩步有效位移，而非第一個較大位移就出球。初階中央區加寬，左右可上下揮。未到位不等同真正出球，機會及停頓紀錄保留，命中後才換目標。
- 保持接球、全手勢、手臂觀測、開始前三秒三擺校正、難度切換、訓練成效與過往歷史，依舊非醫療運動科學教學遊戲。錄影沒有原始鏡頭或逐幀影像座標，不能證明實際 iPhone 準確率；網頁相機仍受遮擋、對焦及影格率限制。
- 回歸測試含錯側不出球、連續正向揮到目標才出球、不中斷切級、靜止不出球。實機測試待使用者確認。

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
PASS V2.8: opposite positioning never fires; continuous correct approach launches into indicated target.
PASS V2.4: endpoint projection identical regardless of swing length; wide casual and narrow advanced windows.
PASS: authentic palm center alone sufficient, pose-only rejected; two unique role buttons.
PASS: calibrated receiver remains still without return; palm enters target then genuine outward movement returns once.
PASS V2.7: palm center anchor, 21-point hand skeleton, no shoulder or elbow required, moving fingertips not treated as translation, stable and mirrored side identification.
PASS V2.7: three live presets, zero timer/score/cadence reset, loose vertical motion and height-independent receiving
PASS V2.7: calibrated continuous two-step stroke, stationary hold does not repeat
PASS V2.7: palm anchor and thumb fallback

```
