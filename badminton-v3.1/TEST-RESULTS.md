# V3.1 邏輯回歸測試
2026-12-19

# iConsole Plus AI 羽球 V3.1｜三級到位引導與成果分享
2026-12-19｜蔣琦瑤老師
- 初階4格，不限高度及前伸；中階3格、個人校正前伸與高度各至少50%；奧運2格、兩者各至少90%。三個條件同時通過才允許中階／奧運出球，不通過保留目前球，指示左右、高度、前伸差距。接球還需到位再外推、符合節奏。門檻屬遊戲規則，非競技驗證標準。
- 前伸以掌面相對尺度校正估算；高度基於個人校正的畫面掌心高度，不是實測三維距離。請固定手機，舒適揮掌，不必用力或持實物。
- 每回合記錄未達標原因（每節拍一次）、保持計時與分數規則。保留 V3.0 手臂運動資料、連續記錄與舊版歷史。
- 成效圖卡 1080×1080 PNG：當日分鐘、命中、有效揮掌、累積次數與分鐘，不包含姓名、體重、相片等。示範排除。短文50字內（連結另列）；原生分享至裝置提供的社群 App；不能保證各 App 接收圖及文字，亦不會自動發文。
- 訪客明確點選本機儲存；歷史摘要 JSON 可下載及重新匯入（去重）；詳細關節等仍可 CSV 匯出。沒有中央伺服器，不會自動跨手機同步或公開歷史。短入口 b/ 導向最新版本總表。
- 合成測試通過，真機相機精度與各社群分享仍需實測。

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
PASS V3.1: height and depth reasons, blocked shot no flight/score, qualifying shot flight, saved reason report, <50 character caption, local save, demo excluded from card

```
