# V3.3 邏輯回歸測試
2026-12-20

# iConsole Plus AI 羽球 V3.3｜圖卡／影片二選一輸出
2026-12-20｜蔣琦瑤老師
- 運動結果頁提供兩個互斥輸出：圖卡PNG（預設）或最後5秒遊戲影片。只有選定的一個媒體檔案會下載或交由原生分享。保留複製50字內短文與可點擊遊戲連結、FB連結分享及LINE文字分享。
- 圖卡可選擇加入最後10秒內的遊戲截圖，合成單一PNG；影片加上當日運動時間、命中及有效揮掌資料與遊戲網址。影片尚未製作時禁止直接分享，無回放則提示改用圖卡。不錄原相機或麥克風；重新訓練或使用者切換即清除本機暫存。
- 保留V3.2嚴謹模式修正、歷史、備份及完整版本入口。合成回歸測試通過。影片實際編碼與社群App接收文字待iPhone真機驗收；不保證社群自動帶入文字。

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
PASS V3.2: upward guide for bad height calibration, continuous 600 ms reach window, stale peak rejected, no automatic shots, 5 s clip frame filter
PASS V3.3: exclusive card/video output selection, correct preview and unavailable video guard

```
