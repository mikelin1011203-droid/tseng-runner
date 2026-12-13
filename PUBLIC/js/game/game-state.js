export const GAME_STATE = Object.freeze({
    START: 'START',
    STORY: 'STORY',
    PLAYING: 'PLAYING',
    PAUSED: 'PAUSED',
    REVIVING: 'REVIVING',
    GAMEOVER: 'GAMEOVER'
});


/**
 * 建立一份獨立的遊戲 Session 狀態。
 *
 * status：目前遊戲流程狀態
 * mode：目前選擇的遊戲模式
 * studentGender：學生模式使用的角色性別
 *
 * 每次呼叫都會回傳新的物件，避免不同遊戲 Session 共用狀態。
 */
export function createGameSession() {
    return {
        status: GAME_STATE.START,
        mode: 'TEACHER',
        studentGender: 'BOY'
    };
}
