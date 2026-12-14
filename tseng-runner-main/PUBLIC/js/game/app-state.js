/**
 * App State
 *
 * 管理遊戲應用程式層級的狀態。
 *
 * 包含玩家名稱、排行榜資料、最佳成績、
 * 目前排行榜分頁及遊戲迴圈時間。
 *
 * 不包含單局玩法、角色實體、計時器或畫面狀態。
 *
 * 每次呼叫都會建立獨立的狀態物件。
 */

export function createAppState() {
    return {
        // 玩家資料
        bestScore: 0,
        playerName: '',

        // 排行榜資料
        localRecords: [],
        activeLbTab: 'TEACHER',
        latestRecordId: '',

        // 介面偏好
        rotateDismissed: false,

        // 遊戲迴圈
        lastTime: 0
    };
}
