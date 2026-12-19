# V2.7 邏輯回歸測試
2026-12-19

# iConsole Plus AI 羽球 V2.7｜自由手勢・虛線引導・即時三級
2026-12-19｜蔣琦瑤老師
- 上一版手部框、接球方框及手掌準星方框全部移除；手掌骨架與掌心移動點持續追蹤，接發球皆採縱向虛線引導；對方落點與 NEXT 保留。前鏡頭原始影像不顯示。
- 以腕和四根手指掌指關節的可見點中心做為移動控制點；可見中心不足時使用拇指 MCP 或其他可靠掌點。握拳、張開、側面、正面、背面不限定手勢分類；寬容級不限制上下或左右揮動角度，仍按實際掌位判斷落點／接球，靜止不擊球。切換取點方式、跳點、重入鏡不直接出球。開啟即追蹤骨架，三秒三次校正不包含正式時間。
- 校正後降低移動門檻（幅度 9%／最小約 2.1% 畫寬），寬容級明確連續位移可單步快速觸發；普通移動仍要求兩步一致。手掌模型先處理，手持鏡頭降低 Pose 更新頻率，肩肘角度在缺失時不補造，骨架測量頻率可能下降。無法保證遮擋、出鏡或所有角度均能辨識。
- 滿版與準備畫面共用一組三級按鈕：初階・寬容（40/100），教練・標準（30/60），奧運金牌・嚴謹（10/40）。目前選項紅色；回合中即時修改容許區及接球時機，保留時間、分數、節拍、校正及進行中的球。難度名稱為娛樂設計，非選手實測標準。
- 回合保存 difficultySegments 與逐球難度；保留原歷史、報表、教學口令、力學實驗室。V2.7 掌心路徑不可與 V2.6 拇指單點直接比較。
- 以最新五秒手機錄影確認舊接球方框與回合結算畫面；合成程式回歸測試涵蓋靜止不擊球、三級切換不中斷、上下自由揮動及掌心備援。未以錄影重新運行相機模型，尚待實機驗證。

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
PASS V2.7: palm center anchor, 21-point hand skeleton, no shoulder or elbow required, moving fingertips not treated as translation, stable and mirrored side identification.
PASS V2.7: three live presets, zero timer/score/cadence reset, loose vertical motion and height-independent receiving
PASS V2.7: calibrated clear one-step stroke, stationary hold does not repeat
PASS V2.7: palm anchor and thumb fallback

```
