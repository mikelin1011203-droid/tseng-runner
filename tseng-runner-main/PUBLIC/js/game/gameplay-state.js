/**
 * 建立單局遊戲進度與玩法數值狀態。
 *
 * 集中管理距離、捕捉進度、生命值、追逐距離、
 * 速度、里程碑、防護盾及特殊模式等單局狀態。
 *
 * 不包含 DOM、Canvas、排行榜紀錄或計時器。
 *
 * 每次呼叫都會建立獨立的狀態物件。
 */
export function createGameplayState() {
    return {
        // 單局進度
        distance: 0,
        isGameOverHandled: false,

        // 老師模式
        catchCount: 0,
        teacherHp: 100,

        // 移動與追逐
        currentSpeed: 360,
        chaseGap: 45,

        // 學生里程碑與防護
        highestMilestoneReached: 0,
        hasShield: false,
        campusEscapedShown: false,

        // Fever Mode
        caffeine: 0,
        isFeverMode: false,

        // 老師怒氣
        teacherRage: 0,
        isTeacherRaging: false,
        ragePreWarned: false,

        // 復甦與單局時間
        reviveCount: 0,
        runStartTime: 0
    };
}
