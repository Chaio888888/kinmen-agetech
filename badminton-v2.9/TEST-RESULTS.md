# V2.9 邏輯回歸測試
2026-12-19

# iConsole Plus AI 羽球 V2.9｜靜止防誤發・單臂三關節揮拍統計
2026-12-19｜蔣琦瑤老師
- 22:47 實測影片與回饋：左右已正確，靜止仍可能發球。保留 V2.8 掌心鏡面定位、落點與橫排三級難度；不再調換左右。
- 真實掌心與手腕同步位移、連續至少兩個同方向影格、最短80ms、掌心累積淨位移達校正幅度14%（最小5.5%、最大10%畫寬；未校正6.5%）、腕位移至少4%畫寬、最低速度及方向一致性。靜止、抖動、僅掌形變化或關節缺失不得出球。停頓照舊只在結算扣分。手持手機本身移動仍可能影響單鏡頭結果。
- 單側肩→肘→腕→掌，用當前手掌骨架控制球；肩肘為獨立觀測，缺失不補造，絕不連接左右肩。提升身體姿勢模型更新頻率，降低不一致配對。
- 回合分析表及歷史每回合依左右手分開：有效角度球數、最小最大、逐球平均±樣本標準差、平均角度幅度、平均與峰值角速度、段長、總路徑、有效採樣秒、平均峰值移速；肩寬校正成立才列估算公尺與m/s。匯出分關節及逐球 CSV。時間為確認揮動至出球，不含出球後隨揮；二維投影不是實際球拍速度或真實關節三維角度。
- 已通過合成回歸測試，包括靜止抖動、手腕靜止但掌心漂移、真正揮動、停頓不重複、已知關節角度與速度、缺失不補造。實機相機準確性尚待驗收。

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
PASS: authentic palm anchor available, wrist required for action; pose-only rejected; two unique role buttons.
PASS: calibrated receiver remains still without return; palm enters target then genuine outward movement returns once.
PASS V2.7: palm center anchor, 21-point hand skeleton, no shoulder or elbow required, moving fingertips not treated as translation, stable and mirrored side identification.
PASS V2.7: three live presets, zero timer/score/cadence reset, loose vertical motion and height-independent receiving
PASS V2.7: calibrated continuous two-step stroke, stationary hold does not repeat
PASS V2.7: palm anchor and thumb fallback
PASS V2.9: repeating stationary jitter, stationary wrist with moving palm, true stroke, hold, missing joint stats
PASS V2.9: known synthetic joint angles, ROM, angular velocity, path, speed and no uncalibrated metres

```
