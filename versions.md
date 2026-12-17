# Kinmen AgeTech｜歷史紀錄本與外掛註冊交接
更新日期：2026-12-17（台灣時間）｜目前版本：V10.07（測試）

[版本總表](index.html) · [最新單人／多人入口](v10.04/index.html) · [工廠多人入口](v10.04/index.html?factory=1) · [永久保留規格](AGENTS.md) · [GitHub 原始專案](https://github.com/Chaio888888/kinmen-agetech)

## 1. 保存範圍與發布狀態

V6.2–V8.3 是依歷史對話重建的教學版本，不等於遺失的 Wix 原始程式；V8.4–V10.04 是在重建版上逐版開發的增量版本。截至 V10.04 保存 43 個獨立版本目錄；另增加 V10.06、V10.07 共 45 個網站目錄、每版遊戲與學生 MD 指令，歷史檔不得覆蓋。V10.04 公開頁面已確認開啟，單人／多人選項已操作成功；所有版本的各手機感測表現、Firebase 實際驗證與跨機連線仍不得視為已驗收。

|早期記錄|已知內容|狀態|
|---|---|---|
|V3.0–3.1|手機手搖／晃動構想|原版及網址待找回|
|V4.0|學生選項、遊戲及封裝|歷史紀錄曾提及檔案，原始版本待核對|
|V4.1|航海操作、120 秒介紹|原版曾測試；原始網址待找回|
|V4.8–5.1|開放發布、手機體驗|原始連結待找回|
|其他 V3.x–V6.1|無充分歷史資料|不可補造版本與網址|

## 2. 外掛程式、帳號註冊與登錄方案（交接重點）

|項目|用途／版本|帳號及目前狀態|
|---|---|---|
|GitHub Pages|全部 43 版靜態網站發布|專案已建立，V10.04 網頁已開啟驗證；學生免 GitHub 帳號|
|Google Firebase Web App|V10.03 起多人房間、2／4／6／8 人同步|已有 Google 帳號、專案、Web App、Realtime Database；匿名登入與規則待核實|
|MediaPipe Holistic|鏡頭人體與手部定位|使用 jsDelivr CDN，無需個別註冊；實機攝影機權限與網路仍必要|
|QRCode.js|多人座位邀請 QR Code|jsDelivr CDN；無帳號，失效可改用邀請連結|
|瀏覽器內建 API|鏡頭、語音、Canvas/JPEG、分享及本機紀錄|無外掛帳號；使用者自主允許相機、分享、儲存|
|LINE／Facebook|成果連結分享|使用一般分享連結；無需 App SDK 註冊，分享者可自登入|
|Apple Watch／胸帶|個人化心率裝置圖示|目前僅圖示，尚無裝置或 HealthKit 串接；不可當實測心率|
|Wix／Gemini／Codex|舊版來源或開發輔助|不屬現版執行依賴，學生不必付費或註冊|

### 2.1 GitHub Pages（網站管理者）

既有 repository： [Chaio888888/kinmen-agetech](https://github.com/Chaio888888/kinmen-agetech)。公開網站：[版本總表](https://chaio888888.github.io/kinmen-agetech/)。

若新管理者須接手：前往 [GitHub](https://github.com/) 註冊／登入並驗證自己的電子郵件；請現任擁有者以正式協作者權限授權既有 repository（不要另建一個會造成網址改變的專案）。在 Settings → Pages 核對來源為 main 分支、/(root)，保留每版獨立目錄及首頁索引。新版本提交後查看 [Actions 部署狀態](https://github.com/Chaio888888/kinmen-agetech/actions)，待成功再用公開 HTTPS 網址實際確認；提交成功不等於已發布。

歷史曾發生 V10.03 公開入口暫時 404；當時可見 Pages 佇列，不能把它當作 Firebase 認證失敗。V10.04 之後已確認公開首頁與兩個模式選項可操作。官方：[Pages 發布來源](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)。

### 2.2 Firebase（多人後端，管理者只需設定一次）

既有 Google 帳號已在使用者提供的手機畫面登入 Firebase。專案顯示名稱 Planning With AI，projectId：planning-with-ai-5b861；Web App 名稱 Kinmen AgeTech；Realtime Database 網址：https://planning-with-ai-5b861-default-rtdb.firebaseio.com。Web App 已在前一階段註冊，資料庫已建立並選擇鎖定模式。公開 Web SDK 設定已接入 [V10.04 multiplayer.js](v10.04/multiplayer.js)；不要另開專案或重新註冊，除非有遷移需要。

管理者設定順序（不是學生登入步驟）：

1. 使用現有 Google 帳號登入 [Firebase Console 專案](https://console.firebase.google.com/project/planning-with-ai-5b861/overview)。需要身份驗證時由帳號擁有者自己完成；不要交付密碼、驗證碼、服務帳戶私鑰或管理權杖。
2. 開啟 [Authentication 登入方式](https://console.firebase.google.com/project/planning-with-ai-5b861/authentication/providers)，確認 Authentication 已初始化，啟用 Anonymous（匿名）並儲存。學生免 Google 帳號，程式用 signInAnonymously 取得臨時身分；此項目前未確認成功。
3. 進入 [Realtime Database 規則](https://console.firebase.google.com/project/planning-with-ai-5b861/database/planning-with-ai-5b861-default-rtdb/rules)。先備份既有規則，再依 [設定教學](v10.04/firebase-setup.html) 核對 [本版規則 JSON](v10.04/firebase-rules.json)，若資料庫亦有其他用途，須保留原有規則並合併專用 rooms 路徑，不可直接覆蓋。未完成前保持鎖定。不要開放全資料庫讀寫。
4. 規則以匿名登入、不可猜測的房間識別碼及座位 UID 限制讀寫；僅持有房間連結的已認證用戶可讀有效房間；房主可開始，座位只能由其 UID 更新。房間約兩小時後失效，並不自動刪除資料；正式營運前須驗證規則、定期清理、用量限制及 App Check 策略。此為教學版，不具正式防作弊保證。
5. [V10.04](v10.04/index.html) 選「多人連線」→「檢查多人連線」。兩部手機先測匿名登入、權限、建立房間、座位 01／02 QR 或連結、就緒、同步開始、次數／速度／距離同步與結果。再逐步擴充 4／6／8 人；60／120／180 秒。房間 QR 私下交付，別公開貼出。
6. 若網頁無法進入，先查 Pages；若網頁可進、匿名登入失敗，查 Authentication／SDK 網路；若 Permission denied 查與現行程式匹配的 Rules；若只在單機成立，查跨機同步與座位。測試失敗時仍可用單人模式，不因後端不可用阻擋單人運動。

Firebase Web SDK 11.10.0 從 gstatic 載入，只有多人模式需要；現有前端依然由 GitHub Pages 發布，不必依 Firebase 註冊精靈另外跑 firebase login/init/deploy 或安裝 npm。Firebase Hosting 已連結的站點並非現行網站部署途徑。費用依實際方案及流量，正式教育使用前檢查配額與帳務，不任意升級計費方案。

官方：[匿名登入](https://firebase.google.com/docs/auth/web/anonymous-auth) · [Realtime Database 安全規則](https://firebase.google.com/docs/database/security/rules-conditions) · [Firebase 方案](https://firebase.google.com/pricing)。

### 2.3 AI 感測、QR、分享與隱私

MediaPipe Holistic 版本 0.5.1675471629，QRCode.js 1.0.0。學生只需可上網、支援 HTTPS/相機的瀏覽器。鏡頭須由使用者主動授權；即時影像在瀏覽器內分析，本版應用不將影像、照片、骨架畫面、個人身高體重或心率傳至多人資料庫；多人只同步房間／座位識別、暱稱、次數、速度、距離、就緒及完成狀態。暱稱預設可用 01–08，避免真名及其他識別資料。開啟相機與分析須明確告知，不進行隱密錄影。

成果卡本機 JPEG 預覽、系統分享或長按儲存備援；實際是否能直接儲存照片取決於 iOS 瀏覽器與分享介面，不保證內嵌瀏覽器行為。歷史本機儲存不是雲端帳號同步；清除網站資料可能遺失個人歷史。LINE／Facebook 分享需使用者自行操作，不自動發文。未接心率裝置時顯示未連線。

## 3. 全版本索引（45 個網站版本）

各版連結與學生指令可單獨使用；V10.01 起另附參數，V10.03 起附 Firebase 設定。

|版本|改版重點|指示與差異|入口與教材|
|---|---|---|---|
|V6.2|原始手部感測|以拇指指定點作為感測示範；早期曾測得良好，後續回報失敗。|[遊戲](v6.2/index.html) · [學生指令](v6.2/student-prompt.html) · [MD](v6.2/student-prompt.md)|
|V6.3|簡化操作步驟|先開啟鏡頭，再開始遊戲；明確操作順序。|[遊戲](v6.3/index.html) · [學生指令](v6.3/student-prompt.html) · [MD](v6.3/student-prompt.md)|
|V6.4|人體尺寸及比例校正|臉寬與肩寬分開校正，允許自由選擇預設值。|[遊戲](v6.4/index.html) · [學生指令](v6.4/student-prompt.html) · [MD](v6.4/student-prompt.md)|
|V6.5|公尺距離及數據優化|擺動估計距離改成公尺，保留一位小數。|[遊戲](v6.5/index.html) · [學生指令](v6.5/student-prompt.html) · [MD](v6.5/student-prompt.md)|
|V6.6|兩種運動模式、四欄數據|耳對耳與肩對肩；數據四欄排列。|[遊戲](v6.6/index.html) · [學生指令](v6.6/student-prompt.html) · [MD](v6.6/student-prompt.md)|
|V6.7|並列操作介面|鏡頭和地圖並列，減少留白。|[遊戲](v6.7/index.html) · [學生指令](v6.7/student-prompt.html) · [MD](v6.7/student-prompt.md)|
|V6.8|數據及畫面比例優化|改善面板比例，平均分配數據欄位。|[遊戲](v6.8/index.html) · [學生指令](v6.8/student-prompt.html) · [MD](v6.8/student-prompt.md)|
|V6.9|直立式金門地圖|地圖改為直立北向，避免地圖下方空白。|[遊戲](v6.9/index.html) · [學生指令](v6.9/student-prompt.html) · [MD](v6.9/student-prompt.md)|
|V7.0|耳肩虛線及音效修復|增加耳側、肩部指引線及動作提示聲。|[遊戲](v7.0/index.html) · [學生指令](v7.0/student-prompt.html) · [MD](v7.0/student-prompt.md)|
|V7.1|胸前感測及畫面調整|耳與胸前肩帶位置分開，改善指引位置；聲音曾獲確認。|[遊戲](v7.1/index.html) · [學生指令](v7.1/student-prompt.html) · [MD](v7.1/student-prompt.md)|
|V7.2|自由手勢及感測框|不用固定拇指；允許手掌、手背、握拳等，仍有感測高度範圍。|[遊戲](v7.2/index.html) · [學生指令](v7.2/student-prompt.html) · [MD](v7.2/student-prompt.md)|
|V7.3|取消感測框及高度限制|跨左右線即可，不要求進入框內或固定高度。|[遊戲](v7.3/index.html) · [學生指令](v7.3/student-prompt.html) · [MD](v7.3/student-prompt.md)|
|V7.4|實測感測良好的基準版|使用者肯定感測，但指引線位置需改善；原判定程式未取得。教學重建採手部中心／腕部。|[遊戲](v7.4/index.html) · [學生指令](v7.4/student-prompt.html) · [MD](v7.4/student-prompt.md)|
|V7.5|人體動態定位|追蹤人體位置來更新左右參考線；後續曾回報感測失敗。|[遊戲](v7.5/index.html) · [學生指令](v7.5/student-prompt.html) · [MD](v7.5/student-prompt.md)|
|V7.6|任意手部碰線|手指、手掌、手腕接觸左右目標即可，不要求整手跨過。|[遊戲](v7.6/index.html) · [學生指令](v7.6/student-prompt.html) · [MD](v7.6/student-prompt.md)|
|V7.7|肩部快速回程感測|放寬腕部／近腕前臂範圍和回程判定，並記錄航段與時間。|[遊戲](v7.7/index.html) · [學生指令](v7.7/student-prompt.html) · [MD](v7.7/student-prompt.md)|
|V7.8|連續航行、台語鼓勵及品牌|60 秒及 60 次完成航段、返航與鼓勵音效。原記錄曾回報感測不動。|[遊戲](v7.8/index.html) · [學生指令](v7.8/student-prompt.html) · [MD](v7.8/student-prompt.md)|
|V7.9|恢復穩定感測及運動前定位|以7.4概念為基準，開始與開鏡頭橘色回饋，先定位人體，保留寬鬆感測。|[遊戲](v7.9/index.html) · [學生指令](v7.9/student-prompt.html) · [MD](v7.9/student-prompt.md)|
|V8.0|按鈕同步及動態定位修正|頂端兩按鈕狀態同步；虛線隨人體移動。|[遊戲](v8.0/index.html) · [學生指令](v8.0/student-prompt.html) · [MD](v8.0/student-prompt.md)|
|V8.1|Web 版等尺寸修正|要求攝影機與地圖同樣大小；原回饋仍有排版問題。|[遊戲](v8.1/index.html) · [學生指令](v8.1/student-prompt.html) · [MD](v8.1/student-prompt.md)|
|V8.2|中文介面優化|保留兩模式、按鈕與數據，以中文呈現；原始版本未取得。|[遊戲](v8.2/index.html) · [學生指令](v8.2/student-prompt.html) · [MD](v8.2/student-prompt.md)|
|V8.3|英文介面及免費發布|全手與腕、近腕前臂觸及區域，動態線、等尺寸畫面與獨立120秒展示。|[遊戲](v8.3/index.html) · [學生指令](v8.3/student-prompt.html) · [MD](v8.3/student-prompt.md)|
|V8.4|滿版鏡頭與透明數據|無底色文字、骨架、虛線航程與簡潔控制。|[遊戲](v8.4/index.html) · [學生指令](v8.4/student-prompt.html) · [MD](v8.4/student-prompt.md)|
|V8.5|直式鏡頭內北向航線|小地圖、去回程、往返次數及剩餘時間估計。|[遊戲](v8.5/index.html) · [學生指令](v8.5/student-prompt.html) · [MD](v8.5/student-prompt.md)|
|V8.6|手機直式滿版實景|鏡頭填滿、骨架座標一致、彩色大字白描邊。|[遊戲](v8.6/index.html) · [學生指令](v8.6/student-prompt.html) · [MD](v8.6/student-prompt.md)|
|V8.7|骨架切換、無框雙點航線|實景與純骨架切換、無框雙點航線與估算運動距離，保留下方進度。|[遊戲](v8.7/index.html) · [學生指令](v8.7/student-prompt.html) · [MD](v8.7/student-prompt.md)|
|V8.8|獨立手部辨識、耳肩線保留|保留耳肩模式與參考線；取消身體定位點，由手掌中心往復位移計次。|[遊戲](v8.8/index.html) · [學生指令](v8.8/student-prompt.html) · [MD](v8.8/student-prompt.md)|
|V8.9|V8.2 感測系統 × V8.7 畫面|恢復 V8.2 觸線判定，保留耳肩參考線，取消身體骨架，僅顯示手部骨架。|[遊戲](v8.9/index.html) · [學生指令](v8.9/student-prompt.html) · [MD](v8.9/student-prompt.md)|
|V9.0|手持手機廣視野|預設完整入鏡、取消中央裁切，支援時嘗試最小鏡頭縮放；保留 V8.2 感測及 V8.7 介面。|[遊戲](v9.0/index.html) · [學生指令](v9.0/student-prompt.html) · [MD](v9.0/student-prompt.md)|
|V9.1|恢復手機直式整頁實景|預設恢復 V8.9 滿版，保留 V9.0 鏡頭廣視野設定及可選完整入鏡。|[遊戲](v9.1/index.html) · [學生指令](v9.1/student-prompt.html) · [MD](v9.1/student-prompt.md)|
|V9.2|廣視野半身取景、左右手與方向引導|不裁切原影像、數據移至鏡頭下、任何指尖或腕部碰線、左右手回程提示。|[遊戲](v9.2/index.html) · [學生指令](v9.2/student-prompt.html) · [MD](v9.2/student-prompt.md)|
|V9.3|滿版透明 HUD、外臂挑戰與成果卡|即時切換三模式、成功失敗語音、自拍同意、近7/30日統計及分享。|[遊戲](v9.3/index.html) · [學生指令](v9.3/student-prompt.html) · [MD](v9.3/student-prompt.md)|
|V9.4|四段取景、耳線外擴與直式航線|四種取景即時調整、耳線每側外擴可校正，雙島去回程船點動畫恢復。|[遊戲](v9.4/index.html) · [學生指令](v9.4/student-prompt.html) · [MD](v9.4/student-prompt.md)|
|V9.5|清晰滿版、長者大字與即時取景|次數速度置頂、底部放大、取消模糊補景、四個可即時按下的取景按鈕。|[遊戲](v9.5/index.html) · [學生指令](v9.5/student-prompt.html) · [MD](v9.5/student-prompt.md)|
|V9.6|恢復十項航海設計、四個個人素材|一般運動保留，創作模式五選參數、隨機、套用、照片本機預覽及虛擬航程。|[遊戲](v9.6/index.html) · [學生指令](v9.6/student-prompt.html) · [MD](v9.6/student-prompt.md)|
|V9.7|左右手自動感測、任一側建立起點|根據23秒錄影改善左手漏計，自動辨識、手動切換、雙線防誤計；保留學生創作。|[遊戲](v9.7/index.html) · [學生指令](v9.7/student-prompt.html) · [MD](v9.7/student-prompt.md)|
|V9.8|個人素材、照片及運動量|預設圖示與自訂、個人資料滑桿、JPEG照片、MET估算及負重指標。|[遊戲](v9.8/index.html) · [學生指令](v9.8/student-prompt.html) · [MD](v9.8/student-prompt.md)|
|V9.9|永久設定與三級感測角度|十項航海設計、四項素材展開；嚴謹±20°、寬容±40°、寬鬆不限角度。|[遊戲](v9.9/index.html) · [學生指令](v9.9/student-prompt.html) · [MD](v9.9/student-prompt.md)|
|V10.0|航行試算與逐次熱量|鏡頭優先、環境設定後置、虛擬重量0–10kg、寶特瓶與教學熱量模型。|[遊戲](v10.0/index.html) · [學生指令](v10.0/student-prompt.html) · [MD](v10.0/student-prompt.md)|
|V10.01|寶特瓶參數與運動評估|實際瓶重、目標熱量、40/30/30評分、成果結論、公開參數頁。|[遊戲](v10.01/index.html) · [學生指令](v10.01/student-prompt.html) · [MD](v10.01/student-prompt.md) · [參數](v10.01/parameters.html)|
|V10.02|鼓勵式評估與 METs|寬鬆缺項不扣分、標準必備資料、運動部位與建議，METs更名。|[遊戲](v10.02/index.html) · [學生指令](v10.02/student-prompt.html) · [MD](v10.02/student-prompt.md) · [參數](v10.02/parameters.html)|
|V10.03|多人競賽與五項運動指標|匿名2/4/6/8人房間、負重顯示、雷達與累積區間；Firebase需設定及實機測試。|[遊戲](v10.03/index.html) · [學生指令](v10.03/student-prompt.html) · [MD](v10.03/student-prompt.md) · [參數](v10.03/parameters.html) · [Firebase設定](v10.03/firebase-setup.html)|
|V10.04|工廠／團體競賽直達入口|2/4/6/8 人房間，連線檢查、就緒人數、邀請連結；跨機需 Firebase 設定。|[遊戲](v10.04/index.html) · [學生指令](v10.04/student-prompt.html) · [MD](v10.04/student-prompt.md) · [參數](v10.04/parameters.html) · [Firebase設定](v10.04/firebase-setup.html)|
|V10.06|同航線直接加入|Dot 原始測試版：五條航線、本機分頁同步，8人卡片，9人以上小頭像。|[遊戲](v10.06/index.html) · [學生指令](v10.06/student-prompt.html) · [MD](v10.06/student-prompt.md)|
|V10.07|同航線 Firebase 連線測試|同一群組連結＋選航線，自動加入；匿名同步、隱私、失敗可本機模擬。真實跨手機待驗證。|[遊戲](v10.07/index.html) · [學生指令](v10.07/student-prompt.html) · [MD](v10.07/student-prompt.md)|

## 歷次詳細更動（保留原紀錄）

## V8.4（2026-12-16）
滿版鏡頭、骨架、透明運動數據及點到點虛線航程；心率未串接，顯示 —。保留 V8.3 原版。

## V8.5（2026-12-16）
電腦直式 9:16、鏡頭內北向航線示意、去回程與到達預估時間、往返次數。保留 V8.4。

## V8.6（2026-12-16）
直式鏡頭中央裁切填滿、骨架對齊、彩色大字白框，保留小地圖及往返控制。保留 V8.5。

## V8.7（2026-12-16）
加入純骨架／實景切換；無框雙端點航線與估算運動距離；保留底部航程和累計距離。不改動感測邏輯，保留 V8.6。

## V8.8（2026-12-16）
實機回饋計數長時間停在 4 次、身體骨架跳動。改獨立手部追蹤、取消身體肩肘原定位點與連線，保留耳肩兩模式及固定參考虛線；手掌中心左右位移計次。保留既有 UI 與航程。保留 V8.7。

## V8.9（2026-12-16）
使用者指定 V8.2 感測系統及 V8.7 介面。保留耳肩定位與原碰線標準、隱藏身體骨架定位點與連線，僅繪手部骨架。V8.8 獨立保留。

## V9.0（2026-12-16）
手持手機廣視野：預設完整入鏡、不強制裁切，請求較寬來源比例及支援時最小鏡頭縮放，保留直式滿版選項及 V8.2 原感測系統。保留 V8.9。

## V9.1（2026-12-16）
恢復 V8.9 直式整頁實景為預設，保留 V9.0 相機廣視野請求與可選完整入鏡；感測邏輯未改，保留 V9.0。

## V9.2（2026-12-16）
廣視野完整來源、鏡頭靠頂、數據在影像下方；左／右手選擇，任一手部點碰對側線及回程方向文字／語音提示。保留 V9.1。實機半身視野受硬體限制。

## V9.3（2026-12-16）
滿版實景延伸與透明數據，耳肩外臂三難度切換；外臂嚴格觸線、方向失敗與 GOOD 回饋、成果卡自拍同意及本機近7/30天統計與自主分享。保留 V9.2。

## V9.4（2026-12-16）
四段取景、耳線雙側擴寬可校正、右側直式虛線雙島航程與去回船點；保留 V9.3 成果分享及本機歷史。

## V9.5（2026-12-16）
清晰單鏡頭、次數速度分列 GOOD/FAIL 左右、底部大字、直接切換四段取景；修正控制列觸控穿透，保留感測與歷史。

## 永久保留功能（2026-12-16）
見 [永久規格 AGENTS.md](AGENTS.md)，歷史版本保持原貌。

## V9.6（2026-12-16）
恢復十項航海設計（每欄五種）、隨機與套用、四個本機個人化素材；一般運動與學生創作獨立，虛擬航程與估算手部距離分離。保留 V9.5。

## V9.7（2026-12-17）
23秒實機錄影回報左手漏計；修正預設右手鎖定與指定起始側，增加自動辨識及即時換手；保留 V9.6 所有功能。

## V9.8（2026-12-17）
保留 V9.7 偵測與所有功能。四素材增加四角色、六手勢、四心率裝置、四道具及水瓶150/500/950mL、小啞鈴重量選擇；可自行上傳。個人資料預設50歲男165cm65kg，可滑桿調整，儲存本機。成果卡JPEG預覽及系統分享儲存照片、長按備援。MET採自選強度參考值2.8/3.8，熱量估算=MET×3.5×kg/200×分鐘；MET-min與7天累計、移動速度、實際額外負重×估算距離（kg·m，非焦耳）；心率未串接不偽造。虛擬道具不等同實際負重。非診斷，無法從鏡頭量測力量與代謝。

## V9.9（2026-12-17）
保留 V9.8 的十項航海欄位、四項個人化素材（含預設選項及照片）、個人設定、MET估算、JPEG成果照片、三個運動模式、四種取景與左右手辨識。首頁預設展開十欄及四素材，遊戲進行中維持滿版。感測難度三種，嚴謹左右參考線均需到達且水平±20°；寬容左右線均需到達且水平±40°；寬鬆任一手部點到達線附近即可，無上下角限制。三者中心與線位置相同，角度為鏡頭影像平面估計，不是臨床關節角度。角度超限回到起始線重新建立起點。保留歷史版本與本機紀錄。使用無需付費的 GitHub Pages。

## V10.0（2026-12-17）
在V9.9基礎上保留十項航海設計、四項個人化素材、個人設定、三級角度感測、左右手辨識、滿版鏡頭、成果卡與MET。啟動/開始置頂，學生環境設定移到鏡頭及運動資訊之後。航程即時試算以60次/分鐘、每次虛擬距離×目標次數為單程，往返為兩航段；單向計分約每兩次動作計一次。虛擬重量0至10kg主選0.5kg、微調0.1kg，預設0，與實際負重分離。橫式寶特瓶，150/600/950mL水重約0.15/0.60/0.95kg，另計瓶重。逐次動作熱量採教學假設模型（非實測）：以使用者提供的65kg、165cm、1秒基準，中位值耳至耳0/.5/1kg為.005/.0075/.0105 kcal；肩至肩.015/.023/.0315 kcal，外側以肩部1.5倍示意外推。0–1kg線性內插，體重調整徒手部分，身高平方及0.5–2倍頻率平方作示意；年齡性別無驗證係數只記錄。與MET估算分開，不可相加。虛擬負重不增加人體熱量。所有數字需實驗驗證；不鼓勵額外負重。

## V10.01（2026-12-17）
本版新增：使用者提供的全幅肩到肩參考熱量表（65kg／60次每分）：0kg 0.90/1.80/2.70 kcal，0.35kg 1.18/2.37/3.55，0.63kg 1.41/2.82/4.23，1.05kg 1.75/3.50/5.25（60/120/180次；小瓶採2.37/120連續模型，有約0.01四捨五入差異）。依體重W/65縮放，負重內插；非基準速度與身高另採未驗證示意係數；耳/外臂模式仍是示意外推。設定實際負重與虛擬道具分離。評估完成率40%、參考線達成率30%、影像軀幹穩定度30%，分級90/75/60。缺少可靠影像資料不給總分，模擬不評真實成績。運動成果呈現分項評分、總分、結論與溫和建議；不把視覺結果稱為醫療診斷、不按分數建議增加負重、不作飲料補償。完整公開參數：parameters.html。

## V10.02（2026-12-17）
V10.02 修正：寬鬆缺項不扣分，以已取得分數除以已取得權重乘100，仍給S/A/B/C及「（資料不足）」；標準（寬容）與嚴謹要求全部三項資料，缺項時顯示已取得原始加權分數／100（資料不足，正式評級待補）。模擬仍無真實評分。所有模式均列出本次耳到耳、肩到肩、雙臂外側有效次數、鼓勵性結論及建議；所有介面、成果卡、教材顯示 METs，小寫s。完整資料時仍使用40/30/30。其餘所有 V10.01 功能保留。

## V10.03（2026-12-17）

保留 V10.02；新增多人競賽房間、2／4／6／8 人、座位 QR 邀請、匿名代號、速度／次數／距離即時榜、五項運動雷達圖與累積日期區間、全螢幕負重／道具、肌群與運動建議、成果分享。使用者曾回報前版無法進入；前端發布與後端設定須分開確認。

## V10.04（2026-12-17）

首頁先選單人運動或多人連線；工廠／班級入口可直接進多人房間，新增連線檢查、就緒人數與邀請連結。保留 V10.03 及早期各版，不改舊程式。已確認公開入口及兩個模式按鈕，實機跨裝置與 Firebase 認證／資料庫設定仍待驗證。

發布紀錄：[V10.04 程式提交](https://github.com/Chaio888888/kinmen-agetech/commit/f22e0daf9c386041cdfd46118c0537bfecf9ab04) · [入口發布紀錄](https://github.com/Chaio888888/kinmen-agetech/commit/4ce86c17fcec9693ec6cf7e8353c2841b94fc473)。

## 4. 下一版不可遺失的功能與驗收清單

- 保留十項航海設定、隨機／套用／返回一般模式、四項個人化素材、角色四種／手勢六種／心率裝置與道具選項、自訂本機照片、清除照片。
- 保留開機單人／多人入口、三運動範圍、左／右／自動、三級感測與四段取景、60 次／60 秒航段、音效與鼓勵。
- 保留個人資料預設 50 歲男性、165 cm、65 kg，可調整；虛擬負重與實際負重分離、運動熱量模型及 METs、五項雷達、累積期間、個人紀錄與成果分享。
- 保留完整評估、肌群說明、鼓勵建議與公開參數連結；資料不足時寬鬆給暫估分、標準／嚴謹標記必備資料不足；不可偽造缺失測量或臨床診斷，METs 與動作模型熱量不可相加。
- 不覆寫或刪除舊版；每次新發行同步補上歷史紀錄、學生指令、必要參數與外掛變更；先回歸測試再發布。手機測試左右手、三級感測、計時、結果、照片分享，並以兩部手機測房間，再測 4／6／8 人。
- 明日優先：確認 Firebase Anonymous、規則與兩手機真實互連，再擴展工廠競賽；未通過前標註「待驗證」。既有全部單人版本仍保留。

## V10.05–V10.07（2026-12-17）

V10.05 為 Dot 多人快加入測試包，另存使用者 Library，未發布。V10.06 為 Dot 原始同航線包，保持原程式；已用 VM 通過同瀏覽器模擬之航線隔離、8→9→8、退出。V10.07 新增 Firebase 11.10.0 真實連線通道及群組隨機連結；保留 5 條航線與既有運動頁。八人是完整卡片顯示門檻，非人數容量保證。匿名登入、routeGroups 規則與真實跨手機尚待驗證；已通過 mock 群組隔離、同意、8→9→8、退出。兩版皆明確標註測試。

[管理員 Firebase 設定](v10.07/firebase-setup.html) · [V10.06](v10.06/index.html) · [V10.07](v10.07/index.html)。

## V10.08（2026-12-17）
2026-12-17 V10.07 Firebase 已經使用者授權發布限定 routeGroups 規則；根路徑讀寫鎖定，匿名只可寫自身 UID；單玩家真實連線、寫入六欄及退出清除驗證成功，雙手機待驗證。V10.08 獨立雷達移至數據報表最後，動態高度避免重疊，純數據與照片共享 JPEG 皆包含圖及五個指標名稱／分數；累積篩選與參數維持。
[遊戲](v10.08/index.html) · [學生指令](v10.08/student-prompt.md)

## V10.09（2026-12-17）
自己的完整鏡頭置左，右側小型即時骨架／自願影像縮圖、四項數據；預設骨架。Firebase routeViews 限定規則已發布，實機跨手機待測。 同群組高熵連結及匿名 UID；每人僅可寫自身資料。影像144×144 JPEG、每秒約一張、無音訊，退出清除；對方可能截圖，不保證離線立即刪除。距離為原有手部估算，不是真實航程。保留單人、報表與學生設計。
[遊戲](v10.09/index.html) · [學生指令](v10.09/student-prompt.md) · [Firebase 規則](v10.09/firebase-rules.json)
