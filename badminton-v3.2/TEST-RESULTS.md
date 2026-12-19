# V3.2 邏輯回歸測試
2026-12-20

# iConsole Plus AI 羽球 V3.2｜奧運到位校正與最後10秒互動分享
2026-12-20｜蔣琦瑤老師
- 錄影：奧運20分停滯，切中階／初階後得分；高度顯示0%、前伸33%等。修正高度校正取上方樣本，目標必在掌心基準上方，避免向下引導及0/100跳變。前伸與高度可在同一手、同一落點、同一難度的最近600ms連續動作內達標；仍需真實揮拍、符合落點才出球。初階4格、中階3格50%、奧運2格90%；深度門檻維持，嚴謹前伸動作辨識改為連續至少2步及12%掌面放大；失去追蹤／切換／出球清掉峰值。相對尺度估算，不是三維距離或實際競技標準。
- 本回合遊戲畫面（不錄原始相機或麥克風）以最多約8fps保留最後10秒於本機暫存，結算可拖動選擇截圖。可按製作最後5秒影片、預覽及下載；瀏覽器支援時選MP4，否則WebM，若不支援錄影則仍可下載截圖與圖卡。重新訓練或切換使用者清除暫存，建議先下載。
- 圖卡、截圖、短片可勾選進原生分享；短文附完整可點擊遊戲網址，也可單獨複製。FB連結分享、LINE文字連結分享按鈕；FB與LINE是否接受混合媒體由社群App決定，不能保證一次完成貼文，提供素材下載及貼上文字流程，不自動發文或上傳後台。
- 保留V3.1所有功能及歷史版本。Node VM合成回歸測試通過；本機瀏覽器執行檔缺失，真機短片編碼與社群發文尚未驗收。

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

```
