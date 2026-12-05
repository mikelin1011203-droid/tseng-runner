# 跑跑曾老師（Tseng Runner）— 程式架構規劃

**文件版本：** 1.0
**專案名稱：** Tseng Runner
**技術架構：** HTML5 Canvas + JavaScript ES Modules + Firebase
**目前分支：** `develop`
**文件狀態：** 漸進式模組化重構階段

---

## 一、專案概述

本專案是一款以校園為主題的 2D 像素風格跑酷遊戲，使用 HTML5 Canvas 負責遊戲畫面繪製，JavaScript 負責遊戲邏輯，Firebase 提供雲端排行榜及使用者驗證功能。

遊戲包含兩種主要模式：

- **老師模式：** 逮住學生。
- **學生模式：** 逃離班導。

其他功能包括：

- 角色選擇
- 遊戲音效
- 技能系統
- 障礙物與道具
- 遊戲暫停與結算
- 本機最佳紀錄
- Firebase 雲端排行榜
- 即時排行榜更新
- 手機觸控操作

目前遊戲程式主要集中在 `PUBLIC/index.html`，JavaScript、CSS 與 HTML 尚未完全分離。

本次重構的主要目標是將單一大型 HTML 檔案逐步拆分成職責明確、容易維護及擴充的模組。

## 二、重構目標

1. 將 HTML、CSS、JavaScript 分離。
2. 將遊戲功能拆分為獨立模組。
3. 使用 JavaScript ES Modules 管理程式依賴。
4. 降低全域變數與 `window` API 的使用。
5. 將 Firebase 資料處理與 UI 顯示分離。
6. 保留現有遊戲功能及操作方式。
7. 保留 Firebase Authentication 與 Firestore 排行榜功能。
8. 提高程式碼可讀性、可測試性與可維護性。
9. 為未來新增遊戲模式、角色及功能預留擴充空間。

## 三、目標資料夾結構

以下為專案的目標架構。音效、圖形素材與遊戲實體等部分模組已建立，其餘模組仍依重構進度逐步拆分。

```text
PUBLIC/
├── index.html
├── 404.html
├── css/
│   ├── style.css
│   ├── menu.css
│   └── game.css
│
└── js/
    ├── main.js
    │
    ├── core/
    │   ├── canvas.js
    │   ├── resize.js
    │   └── game-loop.js
    │
    ├── firebase/
    │   ├── config.js
    │   ├── auth.js
    │   ├── leaderboard.js
    │   └── index.js
    │
    ├── game/
    │   ├── game-state.js
    │   ├── gameplay-state.js
    │   ├── runtime-state.js
    │   ├── timer-state.js
    │   ├── game-config.js
    │   ├── game.js
    │   ├── game-initializer.js
    │   ├── physics.js
    │   ├── collision.js
    │   ├── game-rules.js
    │   ├── result-calculator.js
    │   └── systems/
    │       ├── skill-system.js
    │       ├── spawn-system.js
    │       ├── obstacle-system.js
    │       ├── capture-system.js
    │       ├── teacher-chase.js
    │       ├── teacher-rage.js
    │       └── milestone-system.js
    │
    ├── entities/
    │   ├── runner-entity.js
    │   ├── obstacle.js
    │   └── collectible.js
    │
    ├── graphics/
    │   ├── pixel-art.js
    │   ├── character-sprites.js
    │   ├── object-sprites.js
    │   ├── background.js
    │   ├── speech-bubble.js
    │   └── renderer.js
    │
    ├── effects/
    │   ├── particle-system.js
    │   ├── afterimage-system.js
    │   └── floating-text-system.js
    │
    ├── audio/
    │   └── sound-engine.js
    │
    ├── input/
    │   ├── actions.js
    │   ├── keyboard.js
    │   ├── touch-controls.js
    │   └── event-bindings.js
    │
    ├── services/
    │   ├── leaderboard-service.js
    │   └── record-service.js
    │
    ├── ui/
    │   ├── dom-elements.js
    │   ├── menu.js
    │   ├── hud.js
    │   ├── leaderboard-ui.js
    │   ├── gameover.js
    │   └── cloud-status.js
    │
    └── utils/
        └── html.js

```

## 四、各模組職責

### 4.1 主程式

**`main.js`**

負責整個遊戲的初始化與模組整合。

主要職責：

- 載入並初始化各模組。
- 建立遊戲所需的物件。
- 初始化音效系統。
- 初始化 Firebase。
- 綁定 UI 事件。
- 啟動遊戲主迴圈。

主程式不應直接承擔大量遊戲運算或 Canvas 繪圖工作。

### 4.2 Firebase 模組

**`firebase/config.js`**

管理 Firebase 設定。

**`firebase/auth.js`**

負責：

- Firebase Authentication 初始化。
- 匿名登入。
- Custom Token 登入。
- 使用者登入狀態管理。

**`firebase/leaderboard.js`**

負責：

- Firestore 排行榜資料讀取。
- 排行榜資料寫入。
- 即時資料監聽。
- 排行榜監聽器取消訂閱。
- 雲端資料重新整理。

**`firebase/index.js`**

統一匯出 Firebase 模組需要公開的功能。

設計原則：

Firebase 資料處理不應直接操作 HTML DOM。雲端連線狀態的畫面更新應交由 UI 模組負責。

需保留目前的 Firestore collection 路徑：

`artifacts/{appId}/public/data/leaderboard`

以及既有排行榜資料欄位，避免重構造成舊資料無法讀取。

### 4.3 音效模組

**`audio/sound-engine.js`**

負責遊戲所有音效的產生與播放。

目前使用 Web Audio API，不需要額外的音效套件。

主要類別：

`SoundEngine`

目前包含以下方法：

| 方法                | 功能             |
| ------------------- | ---------------- |
| `init()`            | 初始化音訊環境   |
| `toggleMute()`      | 切換靜音         |
| `playTone()`        | 播放指定音調     |
| `playJump()`        | 跳躍音效         |
| `playSlide()`       | 滑行音效         |
| `playCollect()`     | 收集道具音效     |
| `playCatchImpact()` | 捕捉成功音效     |
| `playSkill()`       | 技能音效         |
| `playFever()`       | 狂熱模式音效     |
| `playVictory()`     | 勝利音效         |
| `playRageWarning()` | 老師暴走警告音效 |
| `playCrash()`       | 碰撞音效         |

音效模組不應依賴遊戲狀態或角色物件。

### 4.4 圖像素材與繪圖模組

**`graphics/pixel-art.js`**

負責：

- `drawPixelMatrix()`
- 將字元矩陣轉換成 Canvas 像素圖。

**`graphics/character-sprites.js`**

集中管理角色素材：

- `TEACHER_PALETTE`
- `TEACHER_RUN_1`
- `TEACHER_RUN_2`
- `TEACHER_SLIDE`
- `STUDENT_PALETTE`
- `STUDENT_RUN_1`
- `STUDENT_RUN_2`
- `STUDENT_SLIDE`
- `GIRL_STUDENT_PALETTE`
- `GIRL_RUN_1`
- `GIRL_RUN_2`
- `GIRL_SLIDE`
- `STUDENT_DINO_1`
- `STUDENT_DINO_2`

**`graphics/object-sprites.js`**

集中管理障礙物與道具素材：

- `OBSTACLE_PALETTE`
- `PIXEL_BAG`
- `PIXEL_DESK`
- `PIXEL_PAPERS`
- `PIXEL_PLANE`
- `PIXEL_LIGHTNING`

**`graphics/renderer.js`**

逐步集中 Canvas 繪圖函式。

目前已匯出：

- `drawSpeechBubble(ctx, text, targetX, targetY, canvasWidth)`：繪製角色頭頂的 16-Bit 像素對話氣泡。
- `drawBackground(ctx, width, height, groundY, bgScrollX)`：繪製遊戲背景、建築物、地面及移動中的地面紋理。
- `drawParticles(ctx, particles)`：繪製遊戲中的粒子效果。
- `drawFloatingTexts(ctx, floatingTexts)`：繪製浮動分數及提示文字。
- `drawShieldEffect(ctx, x, y, playerWidth, playerHeight, animationTime)`：繪製角色防護盾外框與脈動效果。
- `drawShockwave(ctx, shockwaveX, groundY)`：繪製老師技能的雙層震波。
- `drawDinoAfterimages(ctx, afterimages)`：繪製學生技能留下的角色殘影。
- `renderGameFrame(ctx, frame)`：統一協調完整遊戲畫面的繪製順序。

各繪圖函式透過參數取得動態繪圖資料；角色殘影函式由 Renderer 匯入靜態 Sprite 素材與像素繪圖函式。`renderGameFrame()` 接收主程式傳入的 frame 物件，統一處理背景、實體、角色、技能效果、對話氣泡及粒子的繪製順序，不直接讀取遊戲主程式的全域狀態。

角色、障礙物與收集道具各自的 `draw()` 保留在實體類別內；主程式只負責整理當前遊戲狀態並呼叫 `renderGameFrame()`。

### 4.5 遊戲實體模組

**`entities/runner-entity.js`**

管理角色實體。

預計負責：

- 角色位置與尺寸。
- 角色速度。
- 跳躍與滑行狀態。
- 角色動畫狀態。
- 碰撞箱。
- 角色繪製。

**`entities/obstacle.js`**

管理障礙物。

**`entities/collectible.js`**

管理可收集道具。

各實體應盡可能透過建構子接收必要參數，減少直接讀取全域遊戲狀態的情況。

### 4.6 遊戲核心模組

**`game/game-state.js`**

集中管理遊戲流程狀態與 Session 狀態。

目前已匯出：

- `GAME_STATE`：不可變的流程狀態識別值。
- `createGameSession()`：建立新的可變 Session 狀態物件。

Session 狀態目前包含：

- `status`：START、PLAYING、PAUSED 或 GAMEOVER。
- `mode`：TEACHER 或 STUDENT。
- `studentGender`：BOY 或 GIRL。

主程式透過 `gameSession` 物件讀取及更新這三項狀態。單局遊戲進度與玩法數值已由 `game/gameplay-state.js` 集中管理；計時器則由 `game/timer-state.js` 集中管理。視窗尺寸、畫面效果、紀錄與 UI 狀態仍由主程式管理，留待後續整理。

**`game/gameplay-state.js`**

集中管理單局遊戲進度及玩法相關數值。

目前已匯出：

- `createGameplayState()`：建立新的單局遊戲狀態物件。

目前包含：

- `distance`、`isGameOverHandled`：單局距離與結算處理狀態。
- `catchCount`、`teacherHp`：老師模式捕捉進度與生命值。
- `currentSpeed`、`chaseGap`：移動速度與追逐距離。
- `highestMilestoneReached`、`hasShield`：學生里程碑與防護盾狀態。
- `caffeine`、`isFeverMode`：Fever Mode 能量與啟動狀態。
- `teacherRage`、`isTeacherRaging`、`ragePreWarned`：老師怒氣與預警狀態。

此模組只保存單局遊戲狀態，不處理 DOM、Canvas、排行榜紀錄、計時器或遊戲更新運算。

**`game/runtime-state.js`**

集中管理遊戲執行期間的角色參照與動態物件集合。

目前已匯出：

- `createRuntimeState()`：建立新的 Runtime State 物件。

Runtime State 包含：

- `player`、`npc`：主要遊戲角色參照。
- `demoTeacher`、`demoStudent`：開始畫面展示角色參照。
- `obstacles`、`collectibles`：障礙物與收集道具集合。
- `particles`、`dinoAfterimages`、`floatingTexts`：畫面特效集合。

每次呼叫都會建立獨立的物件與陣列。此模組不處理 DOM、Canvas、遊戲規則或計分邏輯。

**`game/timer-state.js`**

集中管理遊戲執行期間的倒數計時器。

目前已匯出：

- `createTimerState()`：建立新的計時器狀態物件。

目前涵蓋：

- 捕捉冷卻與障礙物生成計時。
- 老師提示與怒氣計時。
- 學生里程碑、Fever Mode 及閃電加速計時。
- 技能冷卻與技能持續時間。
- 玩家及 NPC 對話氣泡計時。
- 碰撞停頓與畫面震動計時。

此模組只保存計時器狀態，不執行倒數運算；倒數更新仍由遊戲主程式負責。

**`game/game.js`**

負責遊戲核心流程：

- 遊戲開始。
- 遊戲結束。
- 遊戲更新。
- 遊戲主迴圈。
- 遊戲物件管理。
- 遊戲模式管理。

**`game/physics.js`**

集中管理物理運算，例如角色移動、重力及跳躍。

**`game/collision.js`**

集中管理可獨立使用的碰撞判定函式。

目前已匯出：

- `checkAABB(a, b)`：判斷兩個軸對齊矩形是否重疊，回傳布林值。

此函式不依賴 DOM、Canvas 或遊戲全域狀態。現有遊戲流程仍由主程式呼叫它；後續可再視需要整理其他碰撞邏輯。

### 4.7 輸入控制模組

**`input/controls.js`**

負責處理玩家輸入：

- 鍵盤操作。
- 滑鼠操作。
- 手機觸控操作。
- 跳躍。
- 滑行。
- 技能使用。
- 暫停與恢復。

應將輸入事件與遊戲核心邏輯分離。

### 4.8 UI 模組

**`ui/menu.js`**

負責：

- 開始畫面。
- 遊戲模式選擇。
- 角色性別選擇。
- 玩家名稱輸入。

**`ui/hud.js`**

負責：

- 分數顯示。
- 模式標籤。
- 角色生命值。
- 追逐進度。
- 能量條。
- 技能冷卻顯示。

**`ui/leaderboard-ui.js`**

負責：

- 排行榜視窗。
- 排行榜模式切換。
- 排行榜資料呈現。
- 本機與雲端排行榜整合顯示。

**`ui/gameover.js`**

負責：

- 遊戲結算畫面。
- 最終分數。
- 最佳紀錄。
- 排名資訊。
- 重新開始及返回選單。

**`ui/cloud-status.js`**

負責：

- 雲端連線狀態。
- 錯誤訊息。
- 重新連線按鈕。
- Firebase 狀態顯示。

## 五、目前已盤點的原始程式結構

目前原始程式主要集中於 `PUBLIC/index.html`。

| 原始程式區段    | 內容                        | 盤點狀態   |
| --------------- | --------------------------- | ---------- |
| HTML DOM        | 遊戲畫面、選單、排行榜、HUD | 已盤點     |
| Firebase Script | 驗證、Firestore、排行榜     | 已盤點     |
| SoundEngine     | Web Audio API 音效系統      | 已拆分     |
| Pixel Art       | 角色、障礙物、道具素材      | 已拆分     |
| Entity Classes  | 角色、障礙物、收集道具      | 已拆分     |
| Game State      | Session 與各執行期狀態      | 部分拆分   |
| Gameplay State  | 單局遊戲進度與玩法數值      | 已拆分     |
| Runtime State   | 角色參照與動態物件集合      | 已拆分     |
| Timer State     | 遊戲倒數計時器              | 已拆分     |
| Game Logic      | 更新、碰撞、生成與遊戲流程  | 部分拆分   |
| Renderer        | Canvas 繪圖                 | 部分拆分   |
| Input           | 鍵盤及手機操作              | 待完整盤點 |
| UI Events       | 按鈕與畫面事件              | 初步盤點   |

## 六、目前已知的跨模組依賴

目前 Firebase 與遊戲主程式透過 `window` 交換功能：

| API                           | 提供方   | 使用方    |
| ----------------------------- | -------- | --------- |
| `window.saveScoreToCloud`     | Firebase | Game      |
| `window.getCloudRecords`      | Firebase | Game      |
| `window.refreshCloudNow`      | Firebase | Game / UI |
| `window.retryCloudConnect`    | Firebase | Game / UI |
| `window.refreshLeaderboardUI` | Game     | Firebase  |

未來應逐步改用 ES Modules 的 `import` 與 `export` 管理依賴。

不過，重構時必須保留 Firebase 執行環境可能注入的設定：

- `__firebase_config`
- `__app_id`
- `__initial_auth_token`

這些設定屬於目前執行環境的整合介面，不應在重構時直接移除。

## 七、重構原則

### 7.1 保留原有功能

重構的第一目標是改變程式組織方式，而不是改變遊戲玩法。

除非經過確認，否則不應任意修改：

- 角色移動速度。
- 碰撞判定。
- 遊戲難度。
- 技能效果。
- 分數計算。
- 排行榜資料格式。
- 音效播放時機。

### 7.2 採取漸進式重構

不一次搬移整個大型 HTML 檔案。

每次只處理一個模組：

1. 建立模組檔案。
2. 搬移原始程式碼。
3. 加入 `export` 與 `import`。
4. 修改原始載入方式。
5. 執行遊戲測試。
6. 確認功能正常。
7. Git commit。
8. 再進行下一個模組。

### 7.3 避免循環依賴

模組之間應盡量維持單向依賴。

例如：

- `entities` 可以使用 `graphics`。
- `game` 可以管理 `entities`。
- `ui` 可以呼叫 `game` 提供的公開操作。
- `firebase` 不應直接依賴遊戲畫面 DOM。

若發現兩個模組互相引用，應重新檢查職責分配。

### 7.4 控制全域變數

逐步將原本的全域變數整理成明確的狀態物件或模組內部變數。

不應為了方便而讓所有模組都能直接修改所有遊戲狀態。

### 7.5 保留 Firebase 資料相容性

重構過程中不得任意改動 Firestore collection 路徑及排行榜資料欄位。

應避免測試程式大量寫入正式排行榜資料。

## 八、建議重構順序

| 階段 | 工作項目               | 優先程度 | 完成度                                                                                                   |
| ---- | ---------------------- | -------- | -------------------------------------------------------------------------------------------------------- |
| 1    | 建立目標資料夾結構     | 高       | 部分完成                                                                                                 |
| 2    | 拆分音效模組           | 高       | 已完成                                                                                                   |
| 3    | 拆分像素圖像素材       | 高       | 已完成（本機瀏覽器驗證）                                                                                 |
| 4    | 拆分圖像繪製函式       | 高       | 已完成                                                                                                   |
| 5    | 拆分遊戲實體類別       | 高       | 已完成（靜態及本機瀏覽器驗證）                                                                           |
| 6    | 整理遊戲狀態與核心邏輯 | 高       | 部分完成（Session、Gameplay State、Runtime State、Timer State 及 AABB 碰撞已拆分；畫面與 UI 狀態待整理） |
| 7    | 拆分 Canvas Renderer   | 高       | 已完成（繪圖函式與 renderGameFrame 畫面協調流程已拆分）                                                  |
| 8    | 拆分輸入控制           | 中       | 待執行                                                                                                   |
| 9    | 拆分 UI 模組           | 中       | 待執行                                                                                                   |
| 10   | 拆分 Firebase 模組     | 中       | 待執行                                                                                                   |
| 11   | 分離 CSS               | 中       | 待執行                                                                                                   |
| 12   | 整合測試與清理全域變數 | 高       | 待執行                                                                                                   |

實際順序仍須依完整依賴盤點調整，避免提前搬移造成循環依賴或功能中斷。

## 九、測試與驗收標準

每次模組重構後，至少確認：

### 基本功能

- [ ] 遊戲可以正常載入。
- [ ] 開始畫面正常顯示。
- [ ] 可以選擇遊戲模式。
- [ ] 可以選擇角色。
- [ ] 可以正常開始遊戲。
- [ ] 角色移動正常。
- [ ] 障礙物與道具正常生成。
- [ ] 碰撞判定正常。
- [ ] 技能正常運作。
- [ ] 遊戲暫停與恢復正常。
- [ ] 遊戲結算正常。

### 音效

- [ ] 音效初始化正常。
- [ ] 跳躍、滑行及收集音效正常。
- [ ] 特殊音效正常。
- [ ] 靜音功能正常。

### Firebase

- [ ] 匿名登入正常。
- [ ] 排行榜資料可以讀取。
- [ ] 遊戲紀錄可以正常上傳。
- [ ] 即時排行榜更新正常。
- [ ] 雲端連線錯誤可以正常顯示。
- [ ] 重新連線功能正常。

### 相容性

- [ ] 桌面瀏覽器正常。
- [ ] 手機版畫面正常。
- [ ] 手機觸控操作正常。
- [ ] Firebase Hosting 部署正常。

## 十、建置流程

本專案使用 Tailwind CSS 編譯樣式。

1. 開發者修改 `PUBLIC/css/input.css`。
2. 執行 `npm run build:css`。
3. 編譯結果輸出至 `PUBLIC/css/output.css`。
4. CI 與部署流程會執行 CSS 建置，確保輸出檔案為最新版本。
   現在先補上 `ARCHITECTURE.md` 的第十節。請將以下內容放在原第九節之後：

## 十、建置流程

本專案使用 Tailwind CSS 管理及編譯樣式。

### 10.1 CSS 建置

執行以下指令：

```bash
npm run build:css
```

此指令會讀取 `PUBLIC/css/input.css`，經 Tailwind CSS 編譯後，將結果輸出至 `PUBLIC/css/output.css`。

### **10.2 自動化建置**

CSS 建置也會整合至 GitHub Actions：

- CI 流程：安裝依賴後執行 CSS 建置。
- Deploy 流程：部署至 Firebase Hosting 前重新建置 CSS。

確保自動化檢查與正式部署使用編譯後的樣式檔案。

## 十一、依賴管理

本專案使用 npm 管理前端建置依賴。

### 11.1 依賴安裝

使用以下指令安裝 `package-lock.json` 中鎖定的依賴版本：

```bash
npm ci
```

### **11.2 依賴異動**

新增、移除或更新 npm 套件時，應同步更新並提交：

- `package.json`
- `package-lock.json`

避免兩份檔案的依賴資訊不一致。

## 十二、程式碼品質與自動化檢查

本專案使用 pre-commit 管理提交前檢查，並透過 GitHub Actions 自動執行。

### 12.1 Pre-commit 檢查

執行以下指令：

```bash
pre-commit run --all-files
```

目前檢查項目包含：

- 移除行尾多餘空白。
- 確保檔案結尾有換行。
- 檢查 Git Merge Conflict 標記。
- 驗證 JSON 與 YAML 格式。
- 使用 `node --check` 檢查 JavaScript 語法。

### **12.2 CI 檢查**

GitHub Actions 會自動執行依賴安裝、CSS 建置及 Pre-commit 檢查。

所有檢查應通過後，才進行後續整合。

## 十三、部署流程

本專案使用 Firebase Hosting 作為網站部署平台。

### 13.1 部署觸發條件

當程式碼推送至 `main` 分支時，GitHub Actions 會自動啟動部署流程。

### 13.2 部署步驟

1. 取得 GitHub Repository 程式碼。
2. 設定 Node.js 22 環境。
3. 執行 `npm ci` 安裝依賴。
4. 執行 `npm run build:css` 建置 CSS。
5. 透過 Firebase Action 部署至 Firebase Hosting。

### 13.3 部署憑證

部署流程透過 GitHub Repository Secrets 中的 `FIREBASE_TOKEN` 取得 Firebase 部署憑證。

不得將部署憑證直接寫入程式碼或提交至 Repository。

## 十四、目前進度與後續工作

目前已完成音效、像素圖像及三個主要遊戲實體類別的模組化拆分。

已完成的模組：

| 模組                           | 檔案位置                                  | 狀態                                    |
| ------------------------------ | ----------------------------------------- | --------------------------------------- |
| SoundEngine                    | `PUBLIC/js/audio/sound-engine.js`         | 已拆分                                  |
| Pixel Art 繪圖函式             | `PUBLIC/js/graphics/pixel-art.js`         | 已拆分                                  |
| 角色素材                       | `PUBLIC/js/graphics/character-sprites.js` | 已拆分                                  |
| 物件素材                       | `PUBLIC/js/graphics/object-sprites.js`    | 已拆分                                  |
| RunnerEntity                   | `PUBLIC/js/entities/runner-entity.js`     | 已拆分                                  |
| Obstacle                       | `PUBLIC/js/entities/obstacle.js`          | 已拆分                                  |
| Collectible                    | `PUBLIC/js/entities/collectible.js`       | 已拆分                                  |
| GAME_STATE / createGameSession | `PUBLIC/js/game/game-state.js`            | 流程、模式及角色性別 Session 狀態已集中 |
| Gameplay State                 | `PUBLIC/js/game/gameplay-state.js`        | 單局遊戲進度與玩法數值已集中            |
| Runtime State                  | `PUBLIC/js/game/runtime-state.js`         | 角色參照與動態物件集合已集中            |
| Timer State                    | `PUBLIC/js/game/timer-state.js`           | 遊戲倒數計時器已集中                    |
| checkAABB                      | `PUBLIC/js/game/collision.js`             | 已拆分                                  |
| drawSpeechBubble               | `PUBLIC/js/graphics/renderer.js`          | 已拆分                                  |
| drawBackground                 | `PUBLIC/js/graphics/renderer.js`          | 已拆分                                  |
| drawParticles                  | `PUBLIC/js/graphics/renderer.js`          | 已拆分                                  |
| drawFloatingTexts              | `PUBLIC/js/graphics/renderer.js`          | 已拆分                                  |
| drawShieldEffect               | `PUBLIC/js/graphics/renderer.js`          | 已拆分                                  |
| drawShockwave                  | `PUBLIC/js/graphics/renderer.js`          | 已拆分                                  |
| drawDinoAfterimages            | `PUBLIC/js/graphics/renderer.js`          | 已拆分                                  |
| renderGameFrame                | `PUBLIC/js/graphics/renderer.js`          | 已拆分                                  |

以上模組已從 `PUBLIC/index.html` 分離，並使用 JavaScript ES Modules 的 `import` 與 `export` 管理依賴。

已完成初步盤點：

1. HTML DOM 結構。
2. DOM 與 JavaScript 依賴。
3. 全域宣告與函式。
4. Firebase Script。
5. 音效系統。
6. 像素圖像素材與繪圖函式。
7. 角色、障礙物及收集道具實體類別。
8. 遊戲狀態列舉。
9. AABB 碰撞判定函式。
10. Canvas 對話氣泡繪製函式。
11. Canvas 背景繪製函式。
12. Canvas 粒子及浮動文字繪製函式。
13. Canvas 防護盾與震波效果繪製函式。
14. Canvas 角色殘影繪製函式。
15. Canvas 完整畫面繪製協調函式。
16. 遊戲流程狀態、模式及學生角色性別 Session 狀態物件。
17. Runtime State 角色參照與動態物件集合。
18. Timer State 遊戲倒數計時器。
19. Gameplay State 單局遊戲進度與玩法數值。

接下來需要完成：

1. 將視窗尺寸、背景捲動、畫面效果及 UI／紀錄狀態逐步整理。
2. Game Logic 的更新、生成與主迴圈拆分。
3. 鍵盤及手機觸控輸入模組。
4. UI Events 與 DOM 事件整理。
5. Firebase API 與遊戲主程式之間的依賴整理。
6. HTML、CSS、JavaScript 進一步分離。
7. 完整模組依賴圖及最終資料夾結構確認。

**測試狀態：** 三個遊戲實體模組、遊戲狀態模組、AABB 碰撞模組及 Renderer 模組均通過靜態語法檢查。本機 Chrome 已確認先前遊戲實體、碰撞、背景、粒子及浮動文字模組運作正常；防護盾與震波繪製函式拆分後已完成本機 Chrome 顯示確認；角色殘影拆分已通過本機 Chrome 驗證；renderGameFrame 本次整合後仍需完整瀏覽器驗證；Runtime State、Timer State 與 Gameplay State 整合後亦需執行完整瀏覽器回歸測試。手機裝置與 Firebase Hosting 部署仍待獨立驗證。

**最終目標：** 在完整保留現有遊戲功能的前提下，將原本集中於單一 HTML 檔案的程式，逐步轉換為結構清楚、職責分離、容易維護與擴充的 JavaScript ES Modules 專案。
