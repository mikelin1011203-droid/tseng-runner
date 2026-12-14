/**
 * 建立遊戲執行期物件狀態。
 *
 * 此模組負責管理角色參照，以及遊戲中會動態新增、
 * 更新或移除的物件集合。
 *
 * 不包含 DOM、Canvas、遊戲規則或計分邏輯。
 *
 * 每次呼叫都會建立全新的物件與陣列，避免不同
 * Runtime State 之間意外共用可變資料。
 */
export function createRuntimeState() {
    return {
        // 主要遊戲角色
        player: null,
        npc: null,

        // 主畫面展示角色
        demoTeacher: null,
        demoStudent: null,

        // 遊戲物件集合
        obstacles: [],
        collectibles: [],

        // 畫面特效集合
        particles: [],
        dinoAfterimages: [],
        floatingTexts: []
    };
}
