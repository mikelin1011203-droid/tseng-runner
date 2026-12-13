/**
 * Visual State
 *
 * 集中管理 Canvas 尺寸、背景位置及畫面呈現狀態。
 */

export function createVisualState() {
    return {
        width: 800,
        height: 450,
        groundY: 360,
        bgScrollX: 0,
        shockwaveX: -100,
        speechBubbleText: '',
        npcSpeechBubbleText: '',
        screenShakeIntensity: 0,
        speedLinesAlpha: 0,
        reviveBeamProgress: 0,
    };
}
