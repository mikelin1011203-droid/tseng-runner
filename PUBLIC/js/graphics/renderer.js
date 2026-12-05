import { drawPixelMatrix } from './pixel-art.js';

import {
    GIRL_RUN_1,
    GIRL_RUN_2,
    GIRL_SLIDE,
    STUDENT_DINO_1,
    STUDENT_DINO_2
} from './character-sprites.js';

export function drawSpeechBubble(ctx, text, targetX, targetY, canvasWidth) {
    if (!text) return;
    ctx.save();
    ctx.font = '900 13px "Noto Sans TC", sans-serif';
    const textMetrics = ctx.measureText(text);
    const padX = 12;
    const boxW = Math.ceil(textMetrics.width + padX * 2);
    const boxH = 30;

    let boxX = Math.floor(targetX - boxW / 2);
    boxX = Math.max(10, Math.min(canvasWidth - boxW - 10, boxX));
    const boxY = Math.max(46, Math.floor(targetY - boxH - 12));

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

export function drawBackground(ctx, width, height, groundY, bgScrollX) {
    ctx.fillStyle = '#181e30';
    ctx.fillRect(0, 0, width, groundY);

    ctx.fillStyle = '#0f1320';
    ctx.fillRect(0, 0, width, 28);

    const spacing = 220;
    const offset = -(bgScrollX * 0.65) % spacing;

    for (let x = offset - spacing; x < width + spacing; x += spacing) {
        ctx.fillStyle = '#0b101d';
        ctx.fillRect(Math.floor(x + 20), 44, 110, 96);
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(Math.floor(x + 24), 48, 48, 88);
        ctx.fillRect(Math.floor(x + 78), 48, 48, 88);

        ctx.fillStyle = 'rgba(254, 240, 138, 0.16)';
        ctx.fillRect(Math.floor(x + 88), 58, 18, 18);

        ctx.fillStyle = '#3f2e21';
        ctx.fillRect(Math.floor(x + 150), 54, 52, groundY - 54);
        ctx.fillStyle = '#291d14';
        ctx.fillRect(Math.floor(x + 156), 62, 40, 48);
        ctx.fillStyle = '#facc15';
        ctx.fillRect(Math.floor(x + 192), 140, 5, 5);
    }

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, groundY - 12, width, 12);

    ctx.fillStyle = '#28324a';
    ctx.fillRect(0, groundY, width, height - groundY);

    const tileW = 48;
    const tileOffset = -(bgScrollX % tileW);
    ctx.fillStyle = '#1d2538';
    for (let tx = tileOffset - tileW; tx < width + tileW; tx += tileW) {
        ctx.fillRect(Math.floor(tx), groundY, 3, height - groundY);
    }
    ctx.fillStyle = '#3b486b';
    ctx.fillRect(0, groundY, width, 4);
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

const AFTERIMAGE_GIRL_PALETTE = Object.freeze({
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

const AFTERIMAGE_DINO_PALETTE = Object.freeze({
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
        floatingTexts
    } = frame;

    ctx.save();

    if (screenShakeTimer > 0) {
        const shakeX = (Math.random() - 0.5) * 2 * screenShakeIntensity;
        const shakeY = (Math.random() - 0.5) * 2 * screenShakeIntensity;
        ctx.translate(Math.floor(shakeX), Math.floor(shakeY));
    }

    ctx.clearRect(-20, -20, width + 40, height + 40);

    drawBackground(ctx, width, height, groundY, bgScrollX);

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
