import { drawPixelMatrix } from './pixel-art.js';

import {
    GIRL_RUN_1,
    GIRL_RUN_2,
    GIRL_SLIDE,
    STUDENT_DINO_1,
    STUDENT_DINO_2
} from './character-sprites.js';

export function drawSpeechBubble(ctx, text, targetX, targetY, canvasWidth, minTopY = 46) {
    if (!text) return;
    ctx.save();
    ctx.font = '900 13px "Noto Sans TC", sans-serif';
    const textMetrics = ctx.measureText(text);
    const padX = 12;
    const boxW = Math.ceil(textMetrics.width + padX * 2);
    const boxH = 30;

    let boxX = Math.floor(targetX - boxW / 2);
    boxX = Math.max(10, Math.min(canvasWidth - boxW - 10, boxX));
    const boxY = Math.max(minTopY, Math.floor(targetY - boxH - 12));

    ctx.fillStyle = '#090d16';
    ctx.fillRect(boxX + 3, boxY + 3, boxW, boxH);

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(boxX, boxY, boxW, boxH);

    ctx.strokeStyle = '#111827';
    ctx.lineWidth = 3;
    ctx.strokeRect(boxX, boxY, boxW, boxH);

    const tailX = Math.max(boxX + 10, Math.min(boxX + boxW - 14, Math.floor(targetX - 4)));
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(tailX, boxY + boxH - 1, 8, 6);
    ctx.fillStyle = '#111827';
    ctx.fillRect(tailX - 2, boxY + boxH + 1, 2, 5);
    ctx.fillRect(tailX + 8, boxY + boxH + 1, 2, 5);
    ctx.fillRect(tailX, boxY + boxH + 5, 8, 2);

    ctx.fillStyle = '#111827';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, boxX + boxW / 2, boxY + boxH / 2 + 1);
    ctx.restore();
}

let cachedWallCtx = null;
let cachedWallGroundY = -1;
let cachedWallTheme = '';
let cachedWallGrad = null;

function drawStreetBackground(ctx, width, height, groundY, bgScrollX) {
    if (cachedWallCtx !== ctx || cachedWallGroundY !== groundY || cachedWallTheme !== 'STREET' || !cachedWallGrad) {
        const skyGrad = ctx.createLinearGradient(0, 0, 0, groundY);
        skyGrad.addColorStop(0, '#05070f');
        skyGrad.addColorStop(0.55, '#0b1022');
        skyGrad.addColorStop(1, '#111830');
        cachedWallCtx = ctx;
        cachedWallGroundY = groundY;
        cachedWallTheme = 'STREET';
        cachedWallGrad = skyGrad;
    }
    ctx.fillStyle = cachedWallGrad;
    ctx.fillRect(0, 0, width, groundY);

    // 星空與明月 (柔和低對比夜色，避免搶走角色視線)
    const moonX = ((width * 0.8 - bgScrollX * 0.03) % (width + 160) + (width + 160)) % (width + 160) - 80;
    ctx.fillStyle = 'rgba(254, 240, 138, 0.06)';
    ctx.fillRect(Math.floor(moonX - 18), 34, 62, 62);
    ctx.fillStyle = 'rgba(254, 249, 195, 0.34)';
    ctx.fillRect(Math.floor(moonX - 4), 48, 34, 34);

    const now = performance.now();
    for (let i = 0; i < 18; i++) {
        const sx = ((i * 97 - Math.floor(bgScrollX * 0.05)) % (width + 40) + (width + 40)) % (width + 40) - 20;
        const sy = 18 + ((i * 43) % Math.max(40, Math.floor(groundY * 0.42)));
        const tw = Math.sin(now * 0.004 + i) > 0.2 ? 0.42 : 0.16;
        ctx.fillStyle = `rgba(226, 232, 240, ${tw})`;
        ctx.fillRect(Math.floor(sx), sy, i % 3 === 0 ? 4 : 3, i % 3 === 0 ? 4 : 3);
    }

    // 遠景城市大樓剪影 (0.22x 視差)
    const skySpacing = 180;
    const skyOffset = -(bgScrollX * 0.22) % skySpacing;
    for (let x = skyOffset - skySpacing; x < width + skySpacing; x += skySpacing) {
        const bx = Math.floor(x);
        const h1 = 92 + ((Math.abs(Math.floor(x + bgScrollX * 0.22)) * 13) % 40);
        ctx.fillStyle = '#090e1c';
        ctx.fillRect(bx + 8, groundY - 120, 68, 120);
        ctx.fillStyle = '#0e172e';
        ctx.fillRect(bx + 86, groundY - Math.min(groundY - 30, h1), 78, Math.min(groundY - 30, h1));

        ctx.fillStyle = 'rgba(250, 204, 21, 0.22)';
        for (let wy = groundY - 104; wy < groundY - 26; wy += 20) {
            ctx.fillRect(bx + 18, wy, 10, 10);
            ctx.fillRect(bx + 44, wy, 10, 10);
        }
        ctx.fillStyle = 'rgba(56, 189, 248, 0.17)';
        for (let wy = groundY - 84; wy < groundY - 24; wy += 18) {
            ctx.fillRect(bx + 98, wy, 12, 8);
            ctx.fillRect(bx + 124, wy, 12, 8);
        }
    }

    // 近景大街店面、招牌與暖色路燈 (0.65x 視差)
    const streetSpacing = 260;
    const streetOffset = -(bgScrollX * 0.65) % streetSpacing;
    for (let x = streetOffset - streetSpacing; x < width + streetSpacing; x += streetSpacing) {
        const sx = Math.floor(x);
        // 街邊商店與微光燈牌
        ctx.fillStyle = '#111827';
        ctx.fillRect(sx + 24, groundY - 76, 118, 76);
        ctx.fillStyle = '#070b14';
        ctx.fillRect(sx + 34, groundY - 52, 98, 40);
        ctx.fillStyle = 'rgba(253, 224, 71, 0.09)';
        ctx.fillRect(sx + 38, groundY - 48, 90, 32);
        // 店家像素霓虹看板
        ctx.fillStyle = 'rgba(190, 24, 93, 0.55)';
        ctx.fillRect(sx + 40, groundY - 88, 84, 14);
        ctx.fillStyle = 'rgba(251, 207, 232, 0.42)';
        ctx.fillRect(sx + 46, groundY - 84, 72, 6);

        // 街道路燈與柔和光暈
        const poleX = sx + 196;
        ctx.fillStyle = '#263145';
        ctx.fillRect(poleX, groundY - 146, 6, 146);
        ctx.fillRect(poleX - 18, groundY - 146, 24, 6);
        ctx.fillStyle = 'rgba(253, 224, 71, 0.62)';
        ctx.fillRect(poleX - 18, groundY - 140, 14, 6);
        ctx.fillStyle = 'rgba(253, 224, 71, 0.05)';
        ctx.beginPath();
        ctx.moveTo(poleX - 18, groundY - 134);
        ctx.lineTo(poleX - 4, groundY - 134);
        ctx.lineTo(poleX + 26, groundY);
        ctx.lineTo(poleX - 48, groundY);
        ctx.closePath();
        ctx.fill();
    }

    // 人行道緣石與深夜大街柏油路面
    ctx.fillStyle = '#222b3d';
    ctx.fillRect(0, groundY - 10, width, 10);
    ctx.fillStyle = '#33415c';
    ctx.fillRect(0, groundY - 10, width, 3);

    ctx.fillStyle = '#0f1420';
    ctx.fillRect(0, groundY, width, height - groundY);
    ctx.fillStyle = '#242e42';
    ctx.fillRect(0, groundY, width, 4);

    // 馬路暗金色虛線標線
    const dashSpan = 96;
    const dashOffset = -(bgScrollX % dashSpan);
    ctx.fillStyle = 'rgba(202, 138, 4, 0.48)';
    const laneY = Math.min(height - 14, groundY + Math.max(20, Math.floor((height - groundY) * 0.45)));
    for (let dx = dashOffset - dashSpan; dx < width + dashSpan; dx += dashSpan) {
        ctx.fillRect(Math.floor(dx), laneY, 48, 5);
    }
}

export function drawBackground(ctx, width, height, groundY, bgScrollX, sceneTheme = 'CORRIDOR') {
    if (sceneTheme === 'STREET') {
        drawStreetBackground(ctx, width, height, groundY, bgScrollX);
        return;
    }

    // 夜色牆面漸層 (依 groundY 快取，避免每幀重複配置漸層物件)
    if (cachedWallCtx !== ctx || cachedWallGroundY !== groundY || cachedWallTheme !== 'CORRIDOR' || !cachedWallGrad) {
        const wallGrad = ctx.createLinearGradient(0, 0, 0, groundY);
        wallGrad.addColorStop(0, '#121828');
        wallGrad.addColorStop(0.65, '#192238');
        wallGrad.addColorStop(1, '#141b2e');
        cachedWallCtx = ctx;
        cachedWallGroundY = groundY;
        cachedWallTheme = 'CORRIDOR';
        cachedWallGrad = wallGrad;
    }
    ctx.fillStyle = cachedWallGrad;
    ctx.fillRect(0, 0, width, groundY);

    // 遠景星空與月亮視差層 (0.15x)
    const moonX = ((width * 0.78 - bgScrollX * 0.04) % (width + 160) + (width + 160)) % (width + 160) - 80;
    ctx.fillStyle = 'rgba(254, 240, 138, 0.09)';
    ctx.fillRect(Math.floor(moonX - 18), 44, 56, 56);
    ctx.fillStyle = 'rgba(254, 249, 195, 0.22)';
    ctx.fillRect(Math.floor(moonX - 6), 54, 32, 32);

    // 天花板與閃爍日光燈
    ctx.fillStyle = '#0c101b';
    ctx.fillRect(0, 0, width, 28);

    const spacing = 220;
    const offset = -(bgScrollX * 0.65) % spacing;
    const now = performance.now();

    for (let x = offset - spacing; x < width + spacing; x += spacing) {
        const windowX = Math.floor(x + 20);
        // 走廊高窗外框
        ctx.fillStyle = '#0b101d';
        ctx.fillRect(windowX, 44, 110, 96);
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(windowX + 4, 48, 48, 88);
        ctx.fillRect(windowX + 58, 48, 48, 88);

        // 窗格月光斜射光束
        ctx.fillStyle = 'rgba(148, 163, 184, 0.06)';
        ctx.beginPath();
        ctx.moveTo(windowX + 8, 140);
        ctx.lineTo(windowX + 102, 140);
        ctx.lineTo(windowX + 138, groundY - 12);
        ctx.lineTo(windowX + 26, groundY - 12);
        ctx.closePath();
        ctx.fill();

        // 窗內星星點點
        ctx.fillStyle = 'rgba(254, 240, 138, 0.22)';
        ctx.fillRect(windowX + 68, 58, 14, 14);
        ctx.fillStyle = 'rgba(226, 232, 240, 0.25)';
        ctx.fillRect(windowX + 18, 64, 4, 4);
        ctx.fillRect(windowX + 34, 82, 3, 3);

        // 走廊日光燈管 (偶爾微閃)
        const flicker = Math.sin(now * 0.008 + x * 0.05) > -0.92 ? 1 : 0.35;
        ctx.fillStyle = `rgba(224, 242, 254, ${0.75 * flicker})`;
        ctx.fillRect(windowX + 22, 24, 66, 4);
        ctx.fillStyle = `rgba(186, 230, 253, ${0.1 * flicker})`;
        ctx.fillRect(windowX + 12, 28, 86, 14);

        // 教室木門與公告欄
        ctx.fillStyle = '#3f2e21';
        ctx.fillRect(Math.floor(x + 150), 54, 52, groundY - 54);
        ctx.fillStyle = '#291d14';
        ctx.fillRect(Math.floor(x + 156), 62, 40, 48);
        ctx.fillStyle = '#facc15';
        ctx.fillRect(Math.floor(x + 192), 140, 5, 5);
    }

    // 踢腳板
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, groundY - 12, width, 12);

    // 地板主體與反射高光帶
    ctx.fillStyle = '#28324a';
    ctx.fillRect(0, groundY, width, height - groundY);
    ctx.fillStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.fillRect(0, groundY + 6, width, 10);

    const tileW = 48;
    const tileOffset = -(bgScrollX % tileW);
    ctx.fillStyle = '#1d2538';
    for (let tx = tileOffset - tileW; tx < width + tileW; tx += tileW) {
        ctx.fillRect(Math.floor(tx), groundY, 3, height - groundY);
    }
    ctx.fillStyle = '#3b486b';
    ctx.fillRect(0, groundY, width, 4);
}

export function drawSpeedLines(ctx, width, height, alpha = 0, color = 'rgba(250, 204, 21, 0.35)') {
    if (alpha <= 0.02) return;
    ctx.save();
    ctx.globalAlpha = Math.min(1, alpha);
    ctx.fillStyle = color;
    const t = performance.now() * 0.025;
    for (let i = 0; i < 12; i++) {
        const y = ((i * 37 + Math.floor(t * 2)) % Math.max(120, height - 40)) + 20;
        const len = 60 + ((i * 53) % 110);
        const x = width - ((t * 40 + i * 197) % (width + 180));
        ctx.fillRect(Math.floor(x), Math.floor(y), len, 2);
    }
    ctx.restore();
}

export function drawReviveEffect(ctx, x, y, width, height, groundY, progress) {
    if (progress <= 0 || progress >= 1) return;
    ctx.save();
    const cx = Math.floor(x + width / 2);
    const cy = Math.floor(y + height / 2);
    const beamAlpha = Math.sin(progress * Math.PI);
    const beamWidth = Math.max(12, Math.floor((width + 28) * (1 - progress * 0.35)));

    // 貫穿天地的像素復甦光柱
    const beamGrad = ctx.createLinearGradient(cx - beamWidth / 2, 0, cx + beamWidth / 2, 0);
    beamGrad.addColorStop(0, 'rgba(52, 211, 153, 0)');
    beamGrad.addColorStop(0.5, `rgba(110, 231, 183, ${0.72 * beamAlpha})`);
    beamGrad.addColorStop(1, 'rgba(52, 211, 153, 0)');
    ctx.fillStyle = beamGrad;
    ctx.fillRect(cx - beamWidth / 2, 0, beamWidth, groundY);

    // 內核金色能量柱
    const coreW = Math.max(6, Math.floor(beamWidth * 0.36));
    ctx.fillStyle = `rgba(254, 240, 138, ${0.8 * beamAlpha})`;
    ctx.fillRect(cx - coreW / 2, 0, coreW, groundY);

    // 擴散復甦衝擊光環
    const ringRadius = 16 + progress * 150;
    ctx.strokeStyle = `rgba(52, 211, 153, ${0.95 * (1 - progress)})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, ringRadius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = `rgba(250, 204, 21, ${0.85 * (1 - progress)})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(4, ringRadius * 0.68), 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
}

export function drawParticles(ctx, particles) {
    for (const pt of particles) {
        ctx.fillStyle = pt.color;
        ctx.fillRect(Math.floor(pt.x), Math.floor(pt.y), pt.size, pt.size);
    }
}

export function drawFloatingTexts(ctx, floatingTexts) {
    for (const ft of floatingTexts) {
        ctx.save();
        const alpha = Math.min(1, ft.life * 2);
        ctx.globalAlpha = alpha;
        ctx.font = '900 20px "Noto Sans TC", sans-serif';
        ctx.textAlign = 'center';
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#111827';
        ctx.strokeText(ft.text, Math.floor(ft.x), Math.floor(ft.y));
        ctx.fillStyle = '#facc15';
        ctx.fillText(ft.text, Math.floor(ft.x), Math.floor(ft.y));
        ctx.restore();
    }
}

export function drawShieldEffect(ctx, x, y, playerWidth, playerHeight, animationTime) {
    ctx.save();
    const pulse = Math.sin(animationTime * 0.008) * 2;
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 3;
    ctx.strokeRect(
        Math.floor(x - 7 - pulse),
        Math.floor(y - 7 - pulse),
        Math.floor(playerWidth + 14 + pulse * 2),
        Math.floor(playerHeight + 14 + pulse * 2)
    );
    ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
    ctx.fillRect(
        Math.floor(x - 5),
        Math.floor(y - 5),
        playerWidth + 10,
        playerHeight + 10
    );
    ctx.restore();
}

export function drawShockwave(ctx, shockwaveX, groundY) {
    ctx.save();
    ctx.strokeStyle = '#f472b6';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(shockwaveX - 20, groundY - 28, 36, -Math.PI * 0.45, Math.PI * 0.45);
    ctx.stroke();

    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(shockwaveX - 8, groundY - 28, 48, -Math.PI * 0.45, Math.PI * 0.45);
    ctx.stroke();
    ctx.restore();
}

export const AFTERIMAGE_GIRL_PALETTE = Object.freeze({
    K: '#831843',
    H: '#db2777',
    A: '#f472b6',
    S: '#fbcfe8',
    W: '#fdf2f8',
    P: '#f43f5e',
    B: '#ec4899',
    N: '#be185d',
    Y: '#fde047',
    R: '#fb7185'
});

export const AFTERIMAGE_DINO_PALETTE = Object.freeze({
    K: '#14532d',
    H: '#22c55e',
    S: '#86efac',
    W: '#bbf7d0',
    B: '#16a34a',
    N: '#15803d',
    Y: '#a3e635',
    R: '#4ade80'
});

/**
 * 繪製學生使用技能時留下的角色殘影。
 *
 * @param {CanvasRenderingContext2D} ctx Canvas 2D 繪圖環境
 * @param {Array<object>} afterimages 角色殘影資料
 */
export function drawDinoAfterimages(ctx, afterimages) {
    for (const img of afterimages) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, img.life * 2.2);

        if (img.isGirl) {
            const mat = img.isSliding
                ? GIRL_SLIDE
                : (img.frame === 0 ? GIRL_RUN_1 : GIRL_RUN_2);

            const drawY = img.isSliding ? img.y - 12 : img.y;

            drawPixelMatrix(
                ctx,
                mat,
                AFTERIMAGE_GIRL_PALETTE,
                img.x,
                drawY,
                3
            );
        } else {
            const mat = img.frame === 0
                ? STUDENT_DINO_1
                : STUDENT_DINO_2;

            drawPixelMatrix(
                ctx,
                mat,
                AFTERIMAGE_DINO_PALETTE,
                img.x,
                img.y,
                3
            );
        }

        ctx.restore();
    }
}

/**
 * 繪製一個完整遊戲畫面。
 *
 * 本函式只使用呼叫端傳入的 frame 資料，不讀取遊戲主程式全域變數。
 * 角色、障礙物及收集道具仍由各自的 Entity.draw() 負責外觀繪製。
 *
 * @param {CanvasRenderingContext2D} ctx Canvas 2D 繪圖環境
 * @param {object} frame 當前畫面所需的遊戲狀態與繪圖資料
 */
/**
 * 繪製玩家角色頭頂的像素箭頭與腳底定位光條，突顯目前操作中的角色。
 *
 * @param {CanvasRenderingContext2D} ctx Canvas 2D 繪圖環境
 * @param {object} actor 玩家角色實體
 * @param {number} groundY 地面 Y 座標
 * @param {boolean} hasBubbleAbove 是否正顯示對話氣泡
 */
export function drawPlayerIndicator(ctx, actor, groundY, hasBubbleAbove = false) {
    if (!actor) return;
    ctx.save();

    const cx = Math.floor(actor.x + actor.width / 2);
    const bob = Math.round(Math.sin(performance.now() * 0.01) * 3);

    // 腳底高亮定位光條
    ctx.fillStyle = 'rgba(250, 204, 21, 0.78)';
    ctx.fillRect(Math.floor(actor.x + 2), Math.floor(groundY + 1), Math.max(12, actor.width - 4), 3);

    // 頭頂「YOU」標籤與像素向下箭頭 (若有對話氣泡則自動上移避讓)
    const tipY = Math.max(28, Math.floor(actor.y - (hasBubbleAbove ? 46 : 8) + bob));

    // 像素箭頭外框
    ctx.fillStyle = '#090d16';
    ctx.fillRect(cx - 8, tipY - 10, 16, 4);
    ctx.fillRect(cx - 5, tipY - 6, 10, 3);
    ctx.fillRect(cx - 2, tipY - 3, 4, 3);

    // 像素箭頭主體 (亮金黃)
    ctx.fillStyle = '#facc15';
    ctx.fillRect(cx - 6, tipY - 9, 12, 2);
    ctx.fillRect(cx - 3, tipY - 7, 6, 2);
    ctx.fillRect(cx - 1, tipY - 5, 2, 2);

    if (!hasBubbleAbove) {
        const badgeW = 30;
        const badgeH = 14;
        const bx = cx - Math.floor(badgeW / 2);
        const by = Math.max(8, tipY - 26);
        ctx.fillStyle = '#090d16';
        ctx.fillRect(bx + 1, by + 1, badgeW, badgeH);
        ctx.fillStyle = '#facc15';
        ctx.fillRect(bx, by, badgeW, badgeH);
        ctx.strokeStyle = '#111827';
        ctx.lineWidth = 2;
        ctx.strokeRect(bx, by, badgeW, badgeH);
        ctx.fillStyle = '#111827';
        ctx.font = '900 9px "Press Start 2P", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('YOU', cx, by + badgeH / 2 + 1);
    }

    ctx.restore();
}

export function renderGameFrame(ctx, frame) {
    const {
        width,
        height,
        groundY,
        bgScrollX,
        screenShakeTimer,
        screenShakeIntensity,
        collectibles,
        obstacles,
        dinoAfterimages,
        showDemoActors,
        demoTeacher,
        demoStudent,
        npc,
        player,
        isFeverMode,
        hasShield,
        shieldAnimationTime,
        showShockwave,
        shockwaveX,
        playerSpeechBubbleTimer,
        playerSpeechBubbleText,
        npcSpeechBubbleTimer,
        npcSpeechBubbleText,
        particles,
        floatingTexts,
        speedLinesAlpha = 0,
        speedLinesColor = 'rgba(250, 204, 21, 0.35)',
        reviveBeamProgress = 0,
        sceneTheme = 'CORRIDOR',
        activeDemoMode = 'TEACHER'
    } = frame;

    ctx.save();

    if (screenShakeTimer > 0) {
        const shakeX = (Math.random() - 0.5) * 2 * screenShakeIntensity;
        const shakeY = (Math.random() - 0.5) * 2 * screenShakeIntensity;
        ctx.translate(Math.floor(shakeX), Math.floor(shakeY));
    }

    ctx.clearRect(-20, -20, width + 40, height + 40);

    drawBackground(ctx, width, height, groundY, bgScrollX, sceneTheme);
    drawSpeedLines(ctx, width, height, speedLinesAlpha, speedLinesColor);

    for (const item of collectibles) {
        item.draw(ctx);
    }

    for (const obstacle of obstacles) {
        obstacle.draw(ctx);
    }

    drawDinoAfterimages(ctx, dinoAfterimages);

    if (showDemoActors) {
        if (demoTeacher) demoTeacher.draw(ctx, false);
        if (demoStudent) demoStudent.draw(ctx, false);
        const activeDemoActor = activeDemoMode === 'STUDENT' ? demoStudent : demoTeacher;
        if (activeDemoActor) {
            drawPlayerIndicator(ctx, activeDemoActor, groundY, false);
        }
    } else {
        if (npc) npc.draw(ctx, false);

        if (player) {
            player.draw(ctx, isFeverMode);

            if (hasShield) {
                drawShieldEffect(
                    ctx,
                    player.x,
                    player.y,
                    player.width,
                    player.height,
                    shieldAnimationTime
                );
            }

            if (reviveBeamProgress > 0 && reviveBeamProgress < 1) {
                drawReviveEffect(
                    ctx,
                    player.x,
                    player.y,
                    player.width,
                    player.height,
                    groundY,
                    reviveBeamProgress
                );
            }

            const hasPlayerBubble = Boolean(playerSpeechBubbleTimer > 0 && playerSpeechBubbleText);
            drawPlayerIndicator(ctx, player, groundY, hasPlayerBubble);
        }
    }

    if (
        showShockwave &&
        shockwaveX > 0 &&
        shockwaveX < width + 60
    ) {
        drawShockwave(ctx, shockwaveX, groundY);
    }

    if (player && playerSpeechBubbleTimer > 0 && playerSpeechBubbleText) {
        drawSpeechBubble(
            ctx,
            playerSpeechBubbleText,
            player.x + player.width / 2,
            player.y,
            width
        );
    }

    if (npc && npcSpeechBubbleTimer > 0 && npcSpeechBubbleText) {
        drawSpeechBubble(
            ctx,
            npcSpeechBubbleText,
            npc.x + npc.width / 2,
            npc.y,
            width
        );
    }

    drawParticles(ctx, particles);
    drawFloatingTexts(ctx, floatingTexts);

    ctx.restore();
}
