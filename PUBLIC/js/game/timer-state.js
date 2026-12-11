/**
 * 建立遊戲計時器狀態。
 *
 * 集中管理遊戲各系統使用的倒數計時器，
 * 不負責執行倒數邏輯，也不直接操作遊戲實體或 DOM。
 *
 * 每次呼叫都會建立獨立的計時器狀態物件。
 */
export function createTimerState() {
    return {
        // 捕捉與障礙物生成
        catchCooldown: 0,
        spawnTimer: 1.0,

        // 老師模式提示
        teacherBannerTimer: 0,

        // 學生里程碑提示
        milestoneBannerTimer: 0,

        // Fever Mode 與閃電加速
        feverTimer: 0,
        lightningBoostTimer: 0,

        // 老師怒氣
        teacherRageTimer: 0,

        // 技能
        skillCooldown: 0,
        skillActiveTimer: 0,

        // 角色對話氣泡
        speechBubbleTimer: 0,
        npcSpeechBubbleTimer: 0,

        // 畫面與碰撞效果
        hitstopTimer: 0,
        screenShakeTimer: 0,

        // 復甦動畫與無敵時間
        reviveAnimTimer: 0,
        reviveInvulnTimer: 0,
        dustSpawnTimer: 0
    };
}
