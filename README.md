# 跑跑曾老師（Tseng Runner）

一款以校園生活為主題的 2D 像素風格跑酷遊戲。玩家可以選擇扮演班導，追捕逃跑的學生；也可以扮演學生，躲避老師的追捕。

## 遊戲介紹

遊戲採用 HTML5 Canvas 繪製畫面，結合像素風格角色、障礙物、道具、音效與即時遊戲判定。

### 遊戲模式

#### 1. 老師模式：逮住學生

扮演班導，追捕逃跑的學生。

- 目標：成功抓捕 29 位學生。
- 老師具有生命值，碰撞障礙物會損失生命值。
- 可以使用擴音器技能清除前方障礙物。
- 閃電道具可以恢復生命值並提供加速效果。

#### 2. 學生模式：逃離班導

扮演學生，在老師的追捕下盡可能跑得更遠。

- 可以選擇男學生或女學生。
- 男學生具有暴龍衝刺技能。
- 女學生具有高速衝刺技能。
- 距離達到指定門檻時，可以獲得里程碑獎勵。
- 達到 1000M 可以取得一次性防護盾。

### 共同遊戲機制

- 跳躍與二段跳
- 滑行
- 障礙物生成與碰撞判定
- 閃電道具收集
- Fever Mode
- 粒子與角色殘影效果
- 音效系統
- 暫停與重新開始
- 手機觸控操作
- 本機成績紀錄與雲端排行榜

## 操作方式

| 操作     | 鍵盤                  | 手機     |
| -------- | --------------------- | -------- |
| 跳躍     | Space、↑、W           | 跳躍按鈕 |
| 滑行     | ↓、S                  | 滑行按鈕 |
| 使用技能 | E、左 Shift、右 Shift | 技能按鈕 |

## 技術架構

| 技術                    | 用途                    |
| ----------------------- | ----------------------- |
| HTML5                   | 網頁結構                |
| CSS                     | 遊戲介面與樣式          |
| JavaScript              | 遊戲邏輯與互動          |
| HTML5 Canvas            | 遊戲畫面繪製            |
| Tailwind CSS 3.4        | 本地 CSS 建置與介面樣式 |
| Firebase Authentication | 使用者驗證              |
| Cloud Firestore         | 雲端排行榜資料          |
| Firebase Hosting        | 網頁部署與託管          |

Firebase 使用 CDN 載入 SDK，不需要透過 npm 安裝 Firebase 套件。

## 專案結構

目前遊戲主要程式仍集中在 `PUBLIC/index.html`，正在逐步進行模組化重構。

```text
tseng-runner/
├── ARCHITECTURE.md
├── LICENSE
├── README.md
├── firebase.json
└── PUBLIC/
    ├── 404.html
    ├── index.html
    └── js/
        ├── audio/
        │   └── sound-engine.js
        ├── entities/
        │   ├── runner-entity.js
        │   ├── obstacle.js
        │   └── collectible.js
        ├── game/
        │   ├── collision.js
        │   ├── game-state.js
        │   ├── gameplay-state.js
        │   ├── runtime-state.js
        │   └── timer-state.js
        └── graphics/
            ├── pixel-art.js
            ├── character-sprites.js
            ├── object-sprites.js
            └── renderer.js
```

目前已完成音效引擎、像素矩陣繪圖函式、角色及物件 Sprite 素材、三種遊戲實體、遊戲流程 Session 狀態、Gameplay State、Runtime State、Timer State、AABB 碰撞判定，以及 Canvas 對話氣泡、背景、粒子、浮動文字、防護盾、震波、角色殘影與完整畫面繪製協調流程的模組化。

後續將持續整理畫面、輸入控制、遊戲邏輯、Firebase 與 UI 等模組。

詳細規劃請參閱 [ARCHITECTURE.md](ARCHITECTURE.md)。

## **本機執行**

### **環境需求**

- 現代瀏覽器（建議使用 Chrome 或 Edge）
- Python 3（用於啟動本機 HTTP 伺服器）

### **啟動方式**

在專案根目錄執行：

```
python3 -m http.server 8000 --directory PUBLIC
```

接著開啟瀏覽器：

```
http://localhost:8000
```

停止伺服器可以在終端機按下 `Ctrl + C`。

若要測試 Firebase 雲端功能，還需要正確設定 Firebase Authentication、Firestore 及相關安全規則。

## **Firebase 設定**

本專案使用 Firebase Authentication 與 Cloud Firestore 儲存雲端排行榜。

部署或在其他 Firebase 專案執行時，請確認：

1. Firebase 專案已建立。
2. Authentication 已啟用所需的登入方式。
3. Cloud Firestore 已建立。
4. Firestore Security Rules 已正確設定。
5. Firebase Hosting 的授權網域設定符合實際使用環境。

Firebase Web API Key 會出現在前端程式碼中，不應將它視為伺服器端秘密。真正的資料存取保護必須由 Authentication 與 Firestore Security Rules 負責。

不得將 Firebase Admin SDK 私鑰、服務帳戶金鑰或其他伺服器端秘密提交至 Repository。

## **部署**

本專案已使用 `firebase.json` 將 Firebase Hosting 的公開目錄設定為 `PUBLIC`。

安裝 Firebase CLI 並完成登入及專案設定後，可以使用：

```
firebase deploy --only hosting
```

部署前請確認目前選取的是正確的 Firebase 專案。

## **開發狀態**

目前開發重點：

- 基本跑酷遊戲
- 老師與學生兩種遊戲模式
- 角色選擇
- 障礙物與道具系統
- 技能與特殊效果
- 本機成績紀錄
- Firebase 雲端排行榜
- 手機觸控操作
- Firebase Hosting 部署設定
- 初步程式架構盤點
- JavaScript 模組化重構
- 完成模組化後的整合測試

## **授權**

本專案依照 Repository 中的 LICENSE 文件授權。

未經著作權人授權，不得擅自複製、散布或將本專案程式碼及素材用於其他專案。
